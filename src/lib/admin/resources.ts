// Shared (client + server) description of every admin-managed resource.
// The admin API validates against schemas built from these fields, and the
// admin UI renders its tables and forms from them. Keep this file free of
// server-only imports.

import { z } from "zod";

export type RelationKey =
    | "categories"
    | "courses"
    | "journal"
    | "ecokuji"
    | "faunadex";

export type FieldType =
    | "text"
    | "textarea"
    | "url"
    | "slug"
    | "code"
    | "number"
    | "decimal"
    | "boolean"
    | "select"
    | "relation"
    | "datetime"
    | "lines";

export type AdminField = {
    name: string;
    label: string;
    type: FieldType;
    /** Empty value is stored as null (numbers, dates). */
    nullable?: boolean;
    min?: number;
    max?: number;
    options?: readonly string[];
    relation?: RelationKey;
    help?: string;
    /** Spans both columns in the form grid. */
    wide?: boolean;
};

export type AdminColumn = {
    label: string;
    /** Dot path into the row, e.g. "category.name". */
    path: string;
    format?: "boolean" | "date" | "number";
};

export type AdminResourceConfig = {
    key: string;
    title: string;
    singular: string;
    description: string;
    group: "Konten" | "Gamifikasi" | "Komunitas";
    fields: AdminField[];
    columns: AdminColumn[];
    canCreate: boolean;
    canDelete: boolean;
    deleteWarning?: string;
};

export const RARITIES = ["COMMON", "RARE", "EPIC", "LEGENDARY"] as const;

const imageUrl: AdminField = {
    name: "imageUrl",
    label: "URL gambar",
    type: "url",
    wide: true,
};

export const adminResources: AdminResourceConfig[] = [
    {
        key: "users",
        title: "Pengguna",
        singular: "pengguna",
        description: "Ubah nama atau peran anggota FaunaHeaven.",
        group: "Komunitas",
        canCreate: false,
        canDelete: false,
        fields: [
            { name: "name", label: "Nama", type: "text", max: 80 },
            {
                name: "role",
                label: "Peran",
                type: "select",
                options: ["USER", "ADMIN"],
            },
        ],
        columns: [
            { label: "Nama", path: "name" },
            { label: "Email", path: "email" },
            { label: "Peran", path: "role" },
            { label: "Bergabung", path: "createdAt", format: "date" },
        ],
    },
    {
        key: "categories",
        title: "Kategori kursus",
        singular: "kategori",
        description: "Kelompok topik untuk katalog kursus.",
        group: "Konten",
        canCreate: true,
        canDelete: true,
        deleteWarning: "Kategori yang masih dipakai kursus tidak dapat dihapus.",
        fields: [
            { name: "name", label: "Nama", type: "text", max: 80 },
            { name: "slug", label: "Slug", type: "slug" },
        ],
        columns: [
            { label: "Nama", path: "name" },
            { label: "Slug", path: "slug" },
            { label: "Kursus", path: "_count.courses", format: "number" },
        ],
    },
    {
        key: "courses",
        title: "Kursus",
        singular: "kursus",
        description: "Katalog kursus dan hadiah penyelesaiannya.",
        group: "Konten",
        canCreate: true,
        canDelete: true,
        deleteWarning:
            "Menghapus kursus juga menghapus modul, pendaftaran, dan progres peserta.",
        fields: [
            { name: "title", label: "Judul", type: "text", max: 160 },
            { name: "slug", label: "Slug", type: "slug" },
            {
                name: "categoryId",
                label: "Kategori",
                type: "relation",
                relation: "categories",
            },
            { name: "provider", label: "Penyedia", type: "text", max: 120 },
            {
                name: "description",
                label: "Deskripsi",
                type: "textarea",
                wide: true,
            },
            imageUrl,
            {
                name: "level",
                label: "Tingkat",
                type: "select",
                options: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
            },
            { name: "rating", label: "Rating", type: "decimal", min: 0, max: 5 },
            {
                name: "durationMin",
                label: "Durasi (menit)",
                type: "number",
                min: 1,
            },
            {
                name: "rewardCoins",
                label: "Hadiah koin",
                type: "number",
                min: 0,
            },
        ],
        columns: [
            { label: "Judul", path: "title" },
            { label: "Kategori", path: "category.name" },
            { label: "Modul", path: "_count.modules", format: "number" },
            { label: "Hadiah", path: "rewardCoins", format: "number" },
        ],
    },
    {
        key: "modules",
        title: "Modul kursus",
        singular: "modul",
        description: "Materi belajar di dalam setiap kursus.",
        group: "Konten",
        canCreate: true,
        canDelete: true,
        deleteWarning: "Progres peserta untuk modul ini juga akan terhapus.",
        fields: [
            {
                name: "courseId",
                label: "Kursus",
                type: "relation",
                relation: "courses",
            },
            {
                name: "position",
                label: "Urutan",
                type: "number",
                min: 1,
                help: "Urutan harus unik di dalam satu kursus.",
            },
            { name: "title", label: "Judul", type: "text", max: 160 },
            {
                name: "durationMin",
                label: "Durasi (menit)",
                type: "number",
                min: 1,
            },
            {
                name: "summary",
                label: "Ringkasan",
                type: "textarea",
                wide: true,
            },
            {
                name: "content",
                label: "Isi materi",
                type: "textarea",
                wide: true,
                max: 50000,
            },
        ],
        columns: [
            { label: "Judul", path: "title" },
            { label: "Kursus", path: "course.title" },
            { label: "Urutan", path: "position", format: "number" },
        ],
    },
    {
        key: "journal",
        title: "Jurnal",
        singular: "artikel",
        description: "Artikel jurnal yang dibaca sebelum kuis.",
        group: "Konten",
        canCreate: true,
        canDelete: true,
        deleteWarning:
            "Menghapus artikel juga menghapus pertanyaan kuis dan riwayat jawabannya.",
        fields: [
            { name: "title", label: "Judul", type: "text", max: 160 },
            { name: "slug", label: "Slug", type: "slug" },
            {
                name: "category",
                label: "Kategori",
                type: "select",
                options: ["WILDLIFE", "CONSERVATION", "CLIMATE", "COMMUNITY"],
            },
            {
                name: "readingMin",
                label: "Waktu baca (menit)",
                type: "number",
                min: 1,
            },
            imageUrl,
            {
                name: "excerpt",
                label: "Cuplikan",
                type: "textarea",
                wide: true,
            },
            {
                name: "content",
                label: "Isi artikel",
                type: "textarea",
                wide: true,
                max: 50000,
            },
        ],
        columns: [
            { label: "Judul", path: "title" },
            { label: "Kategori", path: "category" },
            { label: "Kuis", path: "_count.questions", format: "number" },
            { label: "Dibuat", path: "createdAt", format: "date" },
        ],
    },
    {
        key: "questions",
        title: "Pertanyaan kuis",
        singular: "pertanyaan",
        description: "Kuis yang muncul setelah membaca artikel jurnal.",
        group: "Konten",
        canCreate: true,
        canDelete: true,
        fields: [
            {
                name: "journalId",
                label: "Artikel",
                type: "relation",
                relation: "journal",
            },
            { name: "position", label: "Urutan", type: "number", min: 1 },
            {
                name: "question",
                label: "Pertanyaan",
                type: "textarea",
                wide: true,
            },
            {
                name: "options",
                label: "Pilihan jawaban",
                type: "lines",
                wide: true,
                help: "Satu pilihan per baris (2–8 pilihan).",
            },
            {
                name: "answerIndex",
                label: "Jawaban benar",
                type: "number",
                min: 1,
                help: "Nomor baris pilihan yang benar, mulai dari 1.",
            },
        ],
        columns: [
            { label: "Pertanyaan", path: "question" },
            { label: "Artikel", path: "journal.title" },
            { label: "Urutan", path: "position", format: "number" },
        ],
    },
    {
        key: "faqs",
        title: "FAQ",
        singular: "FAQ",
        description: "Pertanyaan umum di halaman bantuan.",
        group: "Komunitas",
        canCreate: true,
        canDelete: true,
        fields: [
            { name: "category", label: "Kategori", type: "text", max: 60 },
            { name: "position", label: "Urutan", type: "number", min: 0 },
            {
                name: "question",
                label: "Pertanyaan",
                type: "text",
                wide: true,
                max: 300,
            },
            { name: "answer", label: "Jawaban", type: "textarea", wide: true },
        ],
        columns: [
            { label: "Pertanyaan", path: "question" },
            { label: "Kategori", path: "category" },
            { label: "Urutan", path: "position", format: "number" },
        ],
    },
    {
        key: "ecokuji",
        title: "Banner EcoKuji",
        singular: "banner",
        description: "Banner gacha, biaya putaran, dan masa aktifnya.",
        group: "Gamifikasi",
        canCreate: true,
        canDelete: true,
        deleteWarning:
            "Banner yang sudah pernah diputar tidak dapat dihapus — nonaktifkan saja.",
        fields: [
            { name: "title", label: "Judul", type: "text", max: 160 },
            { name: "slug", label: "Slug", type: "slug" },
            { name: "category", label: "Kategori", type: "text", max: 60 },
            { name: "active", label: "Aktif", type: "boolean" },
            {
                name: "description",
                label: "Deskripsi",
                type: "textarea",
                wide: true,
            },
            imageUrl,
            {
                name: "spinCost",
                label: "Biaya 1x putar",
                type: "number",
                min: 1,
            },
            {
                name: "tenSpinCost",
                label: "Biaya 10x putar",
                type: "number",
                min: 1,
            },
            {
                name: "startsAt",
                label: "Mulai",
                type: "datetime",
                nullable: true,
            },
            {
                name: "endsAt",
                label: "Berakhir",
                type: "datetime",
                nullable: true,
            },
        ],
        columns: [
            { label: "Judul", path: "title" },
            { label: "Hadiah", path: "_count.prizes", format: "number" },
            { label: "1x", path: "spinCost", format: "number" },
            { label: "Aktif", path: "active", format: "boolean" },
        ],
    },
    {
        key: "prizes",
        title: "Hadiah EcoKuji",
        singular: "hadiah",
        description: "Kartu fauna di setiap banner beserta stok dan bobotnya.",
        group: "Gamifikasi",
        canCreate: true,
        canDelete: true,
        deleteWarning:
            "Hadiah yang sudah pernah dimenangkan tidak dapat dihapus — atur stok ke 0.",
        fields: [
            {
                name: "bannerId",
                label: "Banner",
                type: "relation",
                relation: "ecokuji",
            },
            {
                name: "faunaEntryId",
                label: "Fauna",
                type: "relation",
                relation: "faunadex",
            },
            {
                name: "rarity",
                label: "Kelangkaan",
                type: "select",
                options: RARITIES,
            },
            {
                name: "weight",
                label: "Bobot",
                type: "number",
                min: 0,
                help: "Kartu umum otomatis mendapat bobot 5x.",
            },
            { name: "stock", label: "Stok", type: "number", min: 0 },
            {
                name: "initialStock",
                label: "Stok awal",
                type: "number",
                min: 0,
            },
        ],
        columns: [
            { label: "Fauna", path: "faunaEntry.name" },
            { label: "Banner", path: "banner.title" },
            { label: "Kelangkaan", path: "rarity" },
            { label: "Stok", path: "stock", format: "number" },
        ],
    },
    {
        key: "faunadex",
        title: "FaunaDex",
        singular: "fauna",
        description: "Ensiklopedia kartu fauna yang dapat dikoleksi.",
        group: "Gamifikasi",
        canCreate: true,
        canDelete: true,
        deleteWarning:
            "Fauna yang sudah menjadi hadiah atau koleksi pengguna tidak dapat dihapus.",
        fields: [
            { name: "name", label: "Nama", type: "text", max: 120 },
            { name: "slug", label: "Slug", type: "slug" },
            {
                name: "scientificName",
                label: "Nama ilmiah",
                type: "text",
                max: 160,
            },
            {
                name: "rarity",
                label: "Kelangkaan",
                type: "select",
                options: RARITIES,
            },
            { name: "habitat", label: "Habitat", type: "text", max: 160 },
            imageUrl,
            {
                name: "description",
                label: "Deskripsi",
                type: "textarea",
                wide: true,
            },
        ],
        columns: [
            { label: "Nama", path: "name" },
            { label: "Nama ilmiah", path: "scientificName" },
            { label: "Kelangkaan", path: "rarity" },
        ],
    },
    {
        key: "missions",
        title: "Misi harian",
        singular: "misi",
        description: "Target harian yang memberi koin saat diklaim.",
        group: "Gamifikasi",
        canCreate: true,
        canDelete: true,
        deleteWarning: "Progres misi pengguna juga akan terhapus.",
        fields: [
            { name: "title", label: "Judul", type: "text", max: 120 },
            {
                name: "type",
                label: "Jenis",
                type: "select",
                options: [
                    "COURSE_MODULE",
                    "QUIZ_COMPLETE",
                    "GACHA_SPIN",
                    "COLLECTION_ADD",
                ],
            },
            { name: "target", label: "Target", type: "number", min: 1 },
            {
                name: "rewardCoins",
                label: "Hadiah koin",
                type: "number",
                min: 0,
            },
            { name: "active", label: "Aktif", type: "boolean" },
            {
                name: "description",
                label: "Deskripsi",
                type: "textarea",
                wide: true,
            },
        ],
        columns: [
            { label: "Judul", path: "title" },
            { label: "Jenis", path: "type" },
            { label: "Target", path: "target", format: "number" },
            { label: "Aktif", path: "active", format: "boolean" },
        ],
    },
    {
        key: "promos",
        title: "Kode promo",
        singular: "kode promo",
        description: "Kode yang dapat ditukar pengguna dengan koin.",
        group: "Gamifikasi",
        canCreate: true,
        canDelete: true,
        deleteWarning:
            "Kode yang sudah pernah ditukar tidak dapat dihapus — nonaktifkan saja.",
        fields: [
            {
                name: "code",
                label: "Kode",
                type: "code",
                help: "Huruf besar, angka, - atau _.",
            },
            {
                name: "rewardCoins",
                label: "Hadiah koin",
                type: "number",
                min: 1,
            },
            {
                name: "maxRedemptions",
                label: "Batas penukaran",
                type: "number",
                min: 1,
                nullable: true,
                help: "Kosongkan untuk tanpa batas.",
            },
            { name: "active", label: "Aktif", type: "boolean" },
            {
                name: "startsAt",
                label: "Mulai",
                type: "datetime",
                nullable: true,
            },
            {
                name: "endsAt",
                label: "Berakhir",
                type: "datetime",
                nullable: true,
            },
        ],
        columns: [
            { label: "Kode", path: "code" },
            { label: "Hadiah", path: "rewardCoins", format: "number" },
            { label: "Ditukar", path: "redemptionCount", format: "number" },
            { label: "Aktif", path: "active", format: "boolean" },
        ],
    },
];

export function getAdminResource(key: string) {
    return adminResources.find((resource) => resource.key === key) ?? null;
}

function fieldSchema(field: AdminField): z.ZodType {
    switch (field.type) {
        case "text":
            return z.string().trim().min(1).max(field.max ?? 300);
        case "textarea":
            return z.string().trim().min(1).max(field.max ?? 10000);
        case "url":
            return z.string().trim().url().max(2000);
        case "slug":
            return z
                .string()
                .trim()
                .regex(
                    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                    "Gunakan huruf kecil, angka, dan tanda hubung.",
                )
                .max(120);
        case "code":
            return z
                .string()
                .trim()
                .toUpperCase()
                .regex(/^[A-Z0-9_-]{3,32}$/, "3–32 karakter: A-Z, 0-9, - atau _.");
        case "number": {
            let schema = z.number().int();
            if (field.min !== undefined) schema = schema.min(field.min);
            if (field.max !== undefined) schema = schema.max(field.max);
            return field.nullable ? schema.nullable() : schema;
        }
        case "decimal": {
            let schema = z.number();
            if (field.min !== undefined) schema = schema.min(field.min);
            if (field.max !== undefined) schema = schema.max(field.max);
            return field.nullable ? schema.nullable() : schema;
        }
        case "boolean":
            return z.boolean();
        case "select":
            return z.enum(field.options as [string, ...string[]]);
        case "relation":
            return z.string().min(1);
        case "datetime": {
            const schema = z.iso
                .datetime({ offset: true })
                .transform((value) => new Date(value));
            return field.nullable ? schema.nullable() : schema;
        }
        case "lines":
            return z
                .array(z.string().trim().min(1).max(300))
                .min(2, "Minimal 2 pilihan.")
                .max(8, "Maksimal 8 pilihan.");
    }
}

/**
 * Validation schema for a resource. Creates require every field; updates
 * accept any subset.
 */
export function adminSchema(
    resource: AdminResourceConfig,
    mode: "create" | "update",
) {
    const shape = Object.fromEntries(
        resource.fields.map((field) => [field.name, fieldSchema(field)]),
    );
    const schema = z.object(shape).strict();
    return mode === "create" ? schema : schema.partial();
}
