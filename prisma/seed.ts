import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import {
    JournalCategory,
    MissionType,
    PrizeRarity,
} from "../generated/prisma/enums";
import {
    faunaJournalContent,
    faunaJournalExcerpt,
    faunaJournals,
    iucnGuide,
} from "./seed-data/fauna-journals";
import { kujiBoxes, legacyKuji } from "./seed-data/ecokuji";
import { faunaImages, publicUrl } from "./seed-data/fauna-images";

const adapter = new PrismaPg({
    connectionString: `${process.env.DATABASE_URL}`,
});
const prisma = new PrismaClient({ adapter });

/** Removes content from earlier versions of the seed. Safe to re-run. */
async function removeLegacyContent() {
    // Placeholder journal articles (their quiz questions and attempts cascade).
    await prisma.journal.deleteMany({
        where: {
            id: {
                in: [
                    "journal-elephant-memory",
                    "journal-reef-city",
                    "journal-night-pollinators",
                    "journal-whale-song",
                    "journal-mangrove-shield",
                    "journal-soil-alive",
                    "journal-city-swifts",
                    "journal-river-memory",
                ],
            },
        },
    });
    // The old weighted gacha banners and their non-Indonesian fauna cards.
    const oldBanners = [
        "banner-forest",
        "banner-blue",
        "banner-night",
        "banner-flyways",
        "banner-freshwater",
        "banner-small-wonders",
    ];
    const oldFauna = [
        "fauna-red-panda",
        "fauna-sea-turtle",
        "fauna-snow-leopard",
        "fauna-golden-eagle",
        "fauna-axolotl",
        "fauna-orangutan",
        "fauna-lemur",
        "fauna-pangolin",
        "fauna-polar-bear",
        "fauna-hummingbird",
        "fauna-giant-panda",
        "fauna-blue-whale",
        "fauna-red-fox",
        "fauna-jaguar",
        "fauna-honeybee",
        "fauna-manta-ray",
        "fauna-tree-frog",
        "fauna-wolf",
        "fauna-albatross",
        "fauna-beaver",
        "fauna-chameleon",
        "fauna-giant-otter",
        "fauna-manatee",
        "fauna-firefly",
    ];
    await prisma.gachaDraw.deleteMany({
        where: { banner: { slug: { in: oldBanners } } },
    });
    await prisma.gachaBanner.deleteMany({ where: { slug: { in: oldBanners } } });
    await prisma.collectionTransaction.deleteMany({
        where: { faunaEntryId: { in: oldFauna } },
    });
    await prisma.faunaEntry.deleteMany({ where: { id: { in: oldFauna } } });
    // The first ticket-box version (36 animals from the original web app);
    // FaunaDex now uses the 25 materi animals.
    await prisma.gachaDraw.deleteMany({
        where: { banner: { slug: { in: legacyKuji.banners } } },
    });
    await prisma.gachaBanner.deleteMany({
        where: { slug: { in: legacyKuji.banners } },
    });
    await prisma.collectionTransaction.deleteMany({
        where: { faunaEntryId: { in: legacyKuji.fauna } },
    });
    await prisma.faunaEntry.deleteMany({
        where: { id: { in: legacyKuji.fauna } },
    });
    // Course missions (courses were replaced by materi).
    await prisma.dailyMission.deleteMany({
        where: {
            id: { in: ["mission-learn", "mission-learn-four", "mission-learn-one"] },
        },
    });
}

async function seedMateriAndKuis() {
    // One materi article + 5-question kuis per protected Indonesian animal.
    for (const entry of faunaJournals) {
        const content = faunaJournalContent(entry);
        const words = content.split(/\s+/).length;
        const data = {
            slug: entry.slug,
            title: entry.title,
            group: entry.group,
            excerpt: faunaJournalExcerpt(entry),
            content,
            imageUrl: publicUrl(faunaImages[entry.slug].cover),
            iconUrl: publicUrl(faunaImages[entry.slug].icon),
            category: JournalCategory.WILDLIFE,
            readingMin: Math.max(2, Math.ceil(words / 200)),
        };
        const saved = await prisma.journal.upsert({
            where: { slug: entry.slug },
            create: { id: `journal-${entry.slug}`, ...data },
            update: data,
        });
        for (const [index, item] of entry.questions.entries()) {
            const question = {
                question: item.question,
                options: item.options,
                answerIndex: item.answer,
            };
            await prisma.quizQuestion.upsert({
                where: {
                    journalId_position: {
                        journalId: saved.id,
                        position: index + 1,
                    },
                },
                create: { journalId: saved.id, position: index + 1, ...question },
                update: question,
            });
        }
    }
}

async function seedFaq() {
    const faqs: Array<readonly [string, string, string]> = [
        [
            "Mulai",
            "Bisakah saya menjelajah tanpa akun?",
            "Bisa. Tamu dapat membaca semua materi, melihat daftar kuis, dan FAQ. Akun diperlukan untuk mengerjakan kuis, memutar EcoKuji, dan mengumpulkan koin.",
        ],
        [
            "Belajar",
            "Bagaimana cara mendapatkan koin dari belajar?",
            "Baca materi satwa, lalu kerjakan kuisnya. Setiap kuis hanya bisa dikerjakan sekali: skor sempurna memberi 50 koin, lulus (minimal setengah benar) 25 koin, dan percobaan lainnya 10 koin.",
        ],
        [
            "Akun",
            "Di mana progres saya disimpan?",
            "Progres kuis, profil, koleksi, dan dompet koinmu disimpan dengan aman di database akun FaunaHeaven.",
        ],
        [
            "EcoKuji",
            "Bagaimana cara kerja EcoKuji?",
            "Ada enam box EcoKuji, satu per kelompok satwa. Setiap box berisi 40 tiket dengan tingkat N, SR, SSR, dan UR. Semua tiket yang tersisa punya peluang yang sama, jadi peluang sebuah hadiah adalah sisa tiketnya dibagi seluruh tiket yang tersisa.",
        ],
        [
            "EcoKuji",
            "Apa itu hadiah Last One?",
            "Siapa pun yang menarik tiket terakhir di sebuah box otomatis mendapat hadiah Last One bertingkat MUR. Setelah itu box terisi ulang dan putaran baru dimulai.",
        ],
        [
            "EcoKuji",
            "Bisakah saya mendapatkan kartu yang sama dua kali?",
            "Bisa. Kartu duplikat akan menumpuk di koleksi FaunaDex. Kamu dapat menyimpannya, memberikannya, atau menukar kartu ekstra menjadi koin.",
        ],
        [
            "Misi",
            "Kapan misi harian direset?",
            "Progres misi berdasarkan tanggal dan direset setiap tengah malam WIB.",
        ],
        [
            "Hadiah",
            "Bisakah kode promo digunakan lebih dari sekali?",
            "Setiap kode promo dapat ditukarkan satu kali per akun, sesuai periode aktif dan batas penukaran.",
        ],
        [
            "Koleksi",
            "Bagaimana cara menemukan kartu satwa?",
            "Tarik tiket di EcoKuji, lalu buka FaunaDex untuk melihat setiap satwa yang sudah kamu temukan beserta jumlahnya.",
        ],
        [
            "Aksesibilitas",
            "Apakah FaunaHeaven bisa digunakan di ponsel?",
            "Bisa. Materi, kuis, koleksi, misi, dan EcoKuji dirancang untuk ponsel, tablet, dan desktop.",
        ],
        [
            "Kontak",
            "Bagaimana cara menghubungi tim FaunaHeaven?",
            "Tekan tombol \"Hubungi via WhatsApp\" di halaman FAQ untuk mengobrol langsung dengan tim kami.",
        ],
    ];
    for (const [question, answer] of iucnGuide)
        faqs.push(["Status konservasi", question, answer]);
    for (const [index, [category, question, answer]] of faqs.entries()) {
        const data = { category, question, answer, position: index };
        await prisma.fAQ.upsert({
            where: { id: `faq-${index + 1}` },
            create: { id: `faq-${index + 1}`, ...data },
            update: data,
        });
    }
    // Drop rows left over from a longer, older FAQ list.
    await prisma.fAQ.deleteMany({
        where: {
            id: { startsWith: "faq-" },
            position: { gte: faqs.length },
        },
    });
}

async function seedEcoKuji() {
    // Lists sort by createdAt; pin it so boxes and FaunaDex cards keep the
    // order defined in the seed data, whenever each row was first created.
    const order = (index: number) =>
        new Date(Date.UTC(2026, 0, 1) + index * 60_000);
    let cardIndex = 0;
    for (const [boxIndex, box] of kujiBoxes.entries()) {
        const bannerData = {
            createdAt: order(boxIndex),
            category: box.category,
            title: box.title,
            description: box.description,
            imageUrl: publicUrl(box.image),
            spinCost: 25,
            tenSpinCost: 200,
        };
        const banner = await prisma.gachaBanner.upsert({
            where: { slug: box.slug },
            create: { id: box.slug, slug: box.slug, ...bannerData },
            update: bannerData,
        });
        for (const animal of box.animals) {
            const rarity = PrizeRarity[animal.rarity];
            const faunaData = {
                name: animal.name,
                scientificName: animal.scientificName,
                description: animal.description,
                createdAt: order(cardIndex++),
                imageUrl: publicUrl(animal.image),
                habitat: animal.habitat,
                rarity,
            };
            // Match on the stable id (admins can rename slugs) and leave card
            // text and images alone once created, so admin edits survive a
            // re-seed; only gameplay fields and list order follow the seed.
            const fauna = await prisma.faunaEntry.upsert({
                where: { id: animal.slug },
                create: { id: animal.slug, slug: animal.slug, ...faunaData },
                update: { rarity, createdAt: faunaData.createdAt },
            });
            const isLastOne = animal.rarity === "MUR";
            await prisma.gachaPrize.upsert({
                where: {
                    bannerId_faunaEntryId: {
                        bannerId: banner.id,
                        faunaEntryId: fauna.id,
                    },
                },
                create: {
                    bannerId: banner.id,
                    faunaEntryId: fauna.id,
                    rarity,
                    isLastOne,
                    stock: animal.tickets,
                    initialStock: animal.tickets,
                },
                // Re-seeding must not reset a round that players are in.
                update: { rarity, isLastOne, initialStock: animal.tickets },
            });
        }
    }
    // If a box's ticket counts shrank, a running round can't hold more
    // tickets than a full one.
    await prisma.$executeRaw`UPDATE "GachaPrize" SET "stock" = "initialStock" WHERE "stock" > "initialStock"`;
}

async function seedMissions() {
    const missions = [
        ["mission-quiz", "Uji pemahamanmu", "Selesaikan satu kuis hari ini.", MissionType.QUIZ_COMPLETE, 1, 25],
        ["mission-quiz-two", "Pikiran penuh ingin tahu", "Selesaikan dua kuis hari ini.", MissionType.QUIZ_COMPLETE, 2, 60],
        ["mission-spin", "Coba peruntunganmu", "Tarik satu tiket EcoKuji hari ini.", MissionType.GACHA_SPIN, 1, 20],
        ["mission-collect", "Beri ruang untuk keajaiban", "Kumpulkan satu kartu satwa hari ini.", MissionType.COLLECTION_ADD, 1, 30],
        ["mission-collect-three", "Bangun panduan lapanganmu", "Kumpulkan tiga kartu satwa hari ini.", MissionType.COLLECTION_ADD, 3, 75],
    ] as const;
    for (const [id, title, description, type, target, rewardCoins] of missions)
        await prisma.dailyMission.upsert({
            where: { id },
            create: { id, title, description, type, target, rewardCoins },
            update: { title, description, type, target, rewardCoins },
        });
}

async function seedPromos() {
    const promos = [
        ["WELCOME-WILD", 100, 1000],
        ["FIELD-NOTES", 75, 500],
        ["OCEAN-LOVER", 125, 250],
        ["FOREST-FRIEND", 90, 300],
        ["WILDLIFE-WEEK", 200, 100],
    ] as const;
    for (const [code, rewardCoins, maxRedemptions] of promos)
        await prisma.promoCode.upsert({
            where: { code },
            create: { code, rewardCoins, maxRedemptions },
            update: { rewardCoins, maxRedemptions, active: true },
        });
}

async function main() {
    await removeLegacyContent();
    await seedMateriAndKuis();
    await seedFaq();
    await seedEcoKuji();
    await seedMissions();
    await seedPromos();
}

main().finally(() => prisma.$disconnect());
