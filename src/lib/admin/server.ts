// Server-only: imports Prisma. Never import this from a client component.
import { prisma } from "../prisma";
import type { RelationKey } from "./resources";

type Row = Record<string, unknown>;

/** The subset of a Prisma model delegate the generic admin layer uses. */
type Delegate = {
    findMany(args?: object): Promise<Row[]>;
    findUnique(args: object): Promise<Row | null>;
    create(args: object): Promise<Row>;
    update(args: object): Promise<Row>;
    delete(args: object): Promise<Row>;
};

type ServerResource = {
    delegate: () => Delegate;
    /** findMany arguments for the admin table (include/select/orderBy). */
    list: object;
    /** Cross-field checks; return an error message per field. */
    validate?: (
        data: Row,
        existing: Row | null,
    ) => Record<string, string> | null;
    /** DB row -> admin form values. */
    toForm?: (row: Row) => Row;
    /** Admin form values -> DB data. */
    toDb?: (data: Row) => Row;
};

const asDelegate = (model: unknown) => model as Delegate;

function dateOrder(data: Row, existing: Row | null) {
    const startsAt = (data.startsAt ?? existing?.startsAt) as Date | null;
    const endsAt = (data.endsAt ?? existing?.endsAt) as Date | null;
    if (startsAt && endsAt && new Date(endsAt) <= new Date(startsAt))
        return { endsAt: "Waktu berakhir harus setelah waktu mulai." };
    return null;
}

export const serverResources: Record<string, ServerResource> = {
    users: {
        delegate: () => asDelegate(prisma.user),
        list: {
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
            orderBy: { createdAt: "desc" },
        },
    },
    categories: {
        delegate: () => asDelegate(prisma.courseCategory),
        list: {
            include: { _count: { select: { courses: true } } },
            orderBy: { name: "asc" },
        },
    },
    courses: {
        delegate: () => asDelegate(prisma.course),
        list: {
            include: {
                category: { select: { name: true } },
                _count: { select: { modules: true } },
            },
            orderBy: { createdAt: "desc" },
        },
    },
    modules: {
        delegate: () => asDelegate(prisma.courseModule),
        list: {
            include: { course: { select: { title: true } } },
            orderBy: [{ courseId: "asc" }, { position: "asc" }],
        },
    },
    journal: {
        delegate: () => asDelegate(prisma.journal),
        list: {
            include: { _count: { select: { questions: true } } },
            orderBy: { createdAt: "desc" },
        },
    },
    questions: {
        delegate: () => asDelegate(prisma.quizQuestion),
        list: {
            include: { journal: { select: { title: true } } },
            orderBy: [{ journalId: "asc" }, { position: "asc" }],
        },
        // Stored 0-based; admins work with 1-based option numbers.
        toForm: (row) => ({ ...row, answerIndex: Number(row.answerIndex) + 1 }),
        toDb: (data) =>
            data.answerIndex === undefined
                ? data
                : { ...data, answerIndex: Number(data.answerIndex) - 1 },
        validate: (data, existing) => {
            const options = (data.options ?? existing?.options) as
                | unknown[]
                | undefined;
            const answer =
                data.answerIndex !== undefined
                    ? Number(data.answerIndex)
                    : Number(existing?.answerIndex) + 1;
            if (options && (answer < 1 || answer > options.length))
                return {
                    answerIndex: `Pilih nomor antara 1 dan ${options.length}.`,
                };
            return null;
        },
    },
    faqs: {
        delegate: () => asDelegate(prisma.fAQ),
        list: { orderBy: [{ category: "asc" }, { position: "asc" }] },
    },
    ecokuji: {
        delegate: () => asDelegate(prisma.gachaBanner),
        list: {
            include: { _count: { select: { prizes: true } } },
            orderBy: { createdAt: "desc" },
        },
        validate: dateOrder,
    },
    prizes: {
        delegate: () => asDelegate(prisma.gachaPrize),
        list: {
            include: {
                faunaEntry: { select: { name: true } },
                banner: { select: { title: true } },
            },
            orderBy: [{ bannerId: "asc" }, { rarity: "desc" }],
        },
    },
    faunadex: {
        delegate: () => asDelegate(prisma.faunaEntry),
        list: { orderBy: { createdAt: "desc" } },
    },
    missions: {
        delegate: () => asDelegate(prisma.dailyMission),
        list: { orderBy: { createdAt: "desc" } },
    },
    promos: {
        delegate: () => asDelegate(prisma.promoCode),
        list: { orderBy: { createdAt: "desc" } },
        validate: dateOrder,
    },
};

export async function listRelationOptions(): Promise<
    Record<RelationKey, Array<{ value: string; label: string }>>
> {
    const [categories, courses, journal, ecokuji, faunadex] = await Promise.all(
        [
            prisma.courseCategory.findMany({
                select: { id: true, name: true },
                orderBy: { name: "asc" },
            }),
            prisma.course.findMany({
                select: { id: true, title: true },
                orderBy: { title: "asc" },
            }),
            prisma.journal.findMany({
                select: { id: true, title: true },
                orderBy: { title: "asc" },
            }),
            prisma.gachaBanner.findMany({
                select: { id: true, title: true },
                orderBy: { title: "asc" },
            }),
            prisma.faunaEntry.findMany({
                select: { id: true, name: true },
                orderBy: { name: "asc" },
            }),
        ],
    );
    return {
        categories: categories.map((c) => ({ value: c.id, label: c.name })),
        courses: courses.map((c) => ({ value: c.id, label: c.title })),
        journal: journal.map((j) => ({ value: j.id, label: j.title })),
        ecokuji: ecokuji.map((b) => ({ value: b.id, label: b.title })),
        faunadex: faunadex.map((f) => ({ value: f.id, label: f.name })),
    };
}

/** Maps Prisma known request errors to admin-friendly responses. */
export function describePrismaError(error: unknown) {
    if (typeof error !== "object" || error === null || !("code" in error))
        return null;
    const code = (error as { code: unknown }).code;
    if (code === "P2002")
        return {
            status: 409,
            code: "DUPLICATE",
            message: "Data dengan nilai unik yang sama sudah ada (mis. slug, kode, atau urutan).",
        };
    if (code === "P2003" || code === "P2014")
        return {
            status: 409,
            code: "IN_USE",
            message: "Data ini masih dipakai oleh data lain sehingga tidak dapat diubah atau dihapus.",
        };
    if (code === "P2025")
        return { status: 404, code: "NOT_FOUND", message: "Data tidak ditemukan." };
    return null;
}
