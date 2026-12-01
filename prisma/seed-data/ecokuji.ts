// EcoKuji ticket boxes: one box per animal class, 40 tickets each. Whoever
// draws the final ticket also wins the box's MUR "last one" animal, then the
// box refills. Rarity follows how threatened or iconic the animal is.
//
// Most cards are the 25 materi animals (card art = their /public/icon image,
// slug = materi slug, so FaunaDex links back to the materi). A few extra
// animals from the original web app have their own photo in /public and no
// materi page.

import { faunaJournals } from "./fauna-journals";
import { faunaImages } from "./fauna-images";

export type KujiRarity = "N" | "R" | "SR" | "SSR" | "UR" | "MUR";

export type KujiAnimal = {
    slug: string;
    name: string;
    scientificName: string;
    rarity: KujiRarity;
    /** Tickets per round (1 for the MUR last-one prize, which is never drawn). */
    tickets: number;
    habitat: string;
    /** Path under /public. */
    image: string;
    /** Banner-sized photo under /public (used when this is the last one). */
    cover: string;
    description: string;
};

/** Banner art per box (under /public). */
const boxBanners: Record<string, string> = {
    "box-mamalia": "banner/banner mamalia.jpg",
    "box-aves": "banner/banner burung_aves.jpg",
    "box-reptil": "banner/banner reptil.jpg",
    "box-amfibi": "banner/banner amphibi.jpg",
    "box-invertebrata": "banner/banner invertebrata.jpg",
};

export type KujiBox = {
    slug: string;
    title: string;
    category: string;
    description: string;
    /** Path under /public: the box banner, else the last-one animal's cover. */
    image: string;
    animals: KujiAnimal[];
};

const statusLabels: Record<string, string> = {
    "Critically Endangered": "Kritis / Critically Endangered",
    Endangered: "Terancam Punah / Endangered",
    Vulnerable: "Rentan / Vulnerable",
    "Least Concern": "Risiko Rendah / Least Concern",
};

/** Animals without a materi page (data from the original web app). */
const extraAnimals: Record<
    string,
    Omit<KujiAnimal, "slug" | "rarity" | "tickets" | "description" | "cover"> & {
        status: string;
        fact: string;
        threat: string;
    }
> = {
    "fauna-badak-jawa": { name: "Badak Jawa", scientificName: "Rhinoceros sondaicus", status: "Critically Endangered", fact: "Mamalia terlangka di dunia, dikenali dari satu cula kecilnya.", habitat: "Taman Nasional Ujung Kulon", threat: "Populasi rentan penyakit dan inbreeding.", image: "badak jawa.jpg" },
    "fauna-harimau-sumatera": { name: "Harimau Sumatera", scientificName: "Panthera tigris sumatrae", status: "Critically Endangered", fact: "Subspesies harimau terkecil dengan loreng paling rapat.", habitat: "Hutan tropis dataran rendah Sumatra", threat: "Deforestasi dan jerat pemburu gelap.", image: "harimau sumatera.jpg" },
    "fauna-bekantan": { name: "Bekantan", scientificName: "Nasalis larvatus", status: "Endangered", fact: "Primata berhidung panjang dan perenang handal.", habitat: "Hutan riparian dan mangrove", threat: "Konversi mangrove menjadi tambak.", image: "bekantan.jpg" },
    "fauna-rusa-bawean": { name: "Rusa Bawean", scientificName: "Axis kuhlii", status: "Vulnerable", fact: "Rusa endemik berukuran kecil yang sangat gesit.", habitat: "Hutan sekunder Pulau Bawean", threat: "Kehilangan habitat.", image: "rusa bawean.jpg" },
    "fauna-paus-biru": { name: "Paus Biru", scientificName: "Balaenoptera musculus", status: "Endangered", fact: "Mamalia laut raksasa, hewan terbesar yang pernah hidup di Bumi.", habitat: "Samudra lepas", threat: "Polusi suara laut.", image: "paus biru.jpg" },
    "fauna-elang-jawa": { name: "Elang Jawa", scientificName: "Nisaetus bartelsi", status: "Endangered", fact: "Burung pemangsa endemik Jawa, inspirasi lambang negara Garuda.", habitat: "Hutan primer dan pegunungan Jawa", threat: "Deforestasi dan penangkapan ilegal.", image: "elang jawa.jpg" },
    "fauna-cendrawasih": { name: "Cendrawasih", scientificName: "Paradisaeidae", status: "Least Concern", fact: "Dijuluki burung surga karena bulu jantannya yang sangat indah.", habitat: "Hutan Papua", threat: "Perburuan bulu eksotis.", image: "cendrawasih.jpg" },
    "fauna-buaya-muara": { name: "Buaya Muara", scientificName: "Crocodylus porosus", status: "Least Concern", fact: "Reptil terbesar di dunia yang masih hidup saat ini.", habitat: "Muara sungai, rawa, dan pesisir", threat: "Konflik dengan manusia dan hilangnya rawa.", image: "buaya muara.jpg" },
    "fauna-kupu-goliath": { name: "Kupu Goliath", scientificName: "Ornithoptera goliath", status: "Vulnerable", fact: "Kupu-kupu terbesar kedua di dunia yang rentan terhadap perubahan suhu.", habitat: "Hutan primer dataran tinggi Papua", threat: "Diburu kolektor.", image: "kupu kupu goliath.jpg" },
    "fauna-belalang-anggrek": { name: "Belalang Anggrek", scientificName: "Hymenopus coronatus", status: "Least Concern", fact: "Kaki dan warnanya menyerupai bunga anggrek untuk menipu mangsa.", habitat: "Hutan tropis berbunga", threat: "Diambil untuk peliharaan eksotis.", image: "belalang anggrek.jpg" },
};

/** [box slug, title, category, description, [animal, rarity, tickets][] highest tier first]. */
const boxes: Array<
    [string, string, string, string, Array<[string, KujiRarity, number]>]
> = [
    [
        "box-mamalia",
        "Mamalia",
        "Mamalia",
        "Dari badak bercula satu hingga paus raksasa penjaga samudra.",
        [
            ["fauna-paus-biru", "MUR", 1],
            ["fauna-badak-jawa", "UR", 2],
            ["fauna-harimau-sumatera", "SSR", 6],
            ["fauna-bekantan", "SR", 12],
            ["fauna-rusa-bawean", "N", 20],
        ],
    ],
    [
        "box-aves",
        "Aves",
        "Burung",
        "Burung-burung Nusantara, dari elang jawa sampai cendrawasih.",
        [
            ["fauna-jalak-putih", "MUR", 1],
            ["fauna-cendrawasih", "UR", 2],
            ["fauna-mentok-rimba", "UR", 2],
            ["fauna-elang-jawa", "SSR", 4],
            ["fauna-enggang-cula-papan", "SSR", 4],
            ["fauna-maleo-gunung-waigeo", "SR", 10],
            ["fauna-astrapia-namdur", "N", 18],
        ],
    ],
    [
        "box-reptil",
        "Reptil",
        "Reptil",
        "Kura-kura, penyu, buaya, kadal, dan sang naga purba dari Nusa Tenggara.",
        [
            ["fauna-komodo", "MUR", 1],
            ["fauna-biuku-beluku", "UR", 2],
            ["fauna-labi-labi-moncong-babi", "SSR", 4],
            ["fauna-buaya-muara", "SSR", 4],
            ["fauna-penyu-bromo", "SR", 10],
            ["fauna-soa-payung", "N", 20],
        ],
    ],
    [
        "box-pisces",
        "Pisces",
        "Ikan",
        "Dari ikan purba Sulawesi hingga permata merah Sungai Kapuas.",
        [
            ["fauna-ikan-raja-laut", "MUR", 1],
            ["fauna-pari-gergaji-lancip", "UR", 2],
            ["fauna-arwana-super-red", "SSR", 6],
            ["fauna-ikan-balashark", "SR", 12],
            ["fauna-wader-goa", "N", 20],
        ],
    ],
    [
        "box-amfibi",
        "Amfibi",
        "Amfibi",
        "Katak-katak unik, dari penghuni serasah hingga penerbang tajuk hutan.",
        [
            ["fauna-kodok-merah", "MUR", 1],
            ["fauna-katak-kepala-pipih", "UR", 2],
            ["fauna-katak-terbang-wallace", "SSR", 6],
            ["fauna-katak-bertanduk-jawa", "SR", 12],
            ["fauna-katak-pohon-bibir-putih", "N", 20],
        ],
    ],
    [
        "box-invertebrata",
        "Invertebrata",
        "Invertebrata",
        "Kima raksasa, kepiting kelapa, kupu-kupu raksasa, belalang anggrek, dan fosil hidup laut.",
        [
            ["fauna-kima-raksasa", "MUR", 1],
            ["fauna-ketam-kenari", "UR", 2],
            ["fauna-kupu-goliath", "UR", 2],
            ["fauna-kupu-kupu-sayap-burung-surga", "SSR", 4],
            ["fauna-belalang-anggrek", "SSR", 4],
            ["fauna-nautilus-berongga", "SR", 10],
            ["fauna-belangkas-padi", "N", 18],
        ],
    ],
];

const materi = new Map(faunaJournals.map((entry) => [entry.slug, entry]));

/** Slugs of animals that have a materi page. */
export const materiAnimalSlugs = new Set(materi.keys());

function animal(slug: string, rarity: KujiRarity, tickets: number): KujiAnimal {
    const source = materi.get(slug);
    if (source)
        return {
            slug,
            name: source.title,
            scientificName: source.scientificName,
            rarity,
            tickets,
            habitat: source.origin,
            image: faunaImages[slug].icon,
            cover: faunaImages[slug].cover,
            description: `${source.funFact} Status IUCN: ${source.iucn}. Status di Indonesia: ${source.protection}.`,
        };
    const extra = extraAnimals[slug];
    if (!extra) throw new Error(`Unknown kuji animal ${slug}`);
    return {
        slug,
        name: extra.name,
        scientificName: extra.scientificName,
        rarity,
        tickets,
        habitat: extra.habitat,
        image: extra.image,
        cover: extra.image,
        description: `${extra.fact} Status IUCN: ${statusLabels[extra.status] ?? extra.status}. Ancaman utama: ${extra.threat}`,
    };
}

export const kujiBoxes: KujiBox[] = boxes.map(
    ([slug, title, category, description, animals]) => {
        const built = animals.map(([animalSlug, rarity, tickets]) =>
            animal(animalSlug, rarity, tickets),
        );
        return {
            slug,
            title,
            category,
            description,
            image:
                boxBanners[slug] ??
                built.find((item) => item.rarity === "MUR")!.cover,
            animals: built,
        };
    },
);

/** Slugs used by earlier versions of the EcoKuji seed (removed on seed). */
export const legacyKuji = {
    banners: [
        "kuji-mamalia",
        "kuji-aves",
        "kuji-reptilia",
        "kuji-pisces",
        "kuji-amphibia",
        "kuji-invertebrata",
    ],
    fauna: [
        "satwa-badak-jawa", "satwa-harimau-sumatra", "satwa-bekantan", "satwa-rusa-bawean", "satwa-kancil", "satwa-paus-biru",
        "satwa-jalak-bali", "satwa-elang-jawa", "satwa-rangkong-gading", "satwa-kakatua-raja", "satwa-burung-gereja", "satwa-cendrawasih",
        "satwa-penyu-sisik", "satwa-buaya-muara", "satwa-sanca-kembang", "satwa-biawak-air", "satwa-tokek-rumah", "satwa-komodo",
        "satwa-hiu-paus", "satwa-pari-manta", "satwa-ikan-napoleon", "satwa-kuda-laut", "satwa-ikan-badut", "satwa-arwana-super-red",
        "satwa-katak-darah", "satwa-katak-tanduk", "satwa-katak-pohon", "satwa-kodok-lembu", "satwa-bangkong-kolong", "satwa-katak-terbang-wallace",
        "satwa-kupu-goliath", "satwa-ketam-kenari", "satwa-kalajengking-hutan", "satwa-bintang-laut", "satwa-kumbang-badak", "satwa-belalang-anggrek",
    ],
};
