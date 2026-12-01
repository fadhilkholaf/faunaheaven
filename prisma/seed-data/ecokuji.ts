// EcoKuji ticket boxes built from the 25 materi animals: one box per animal
// class, 40 tickets each (UR 2, SSR 6, SR 12, N 20). Whoever draws the final
// ticket also wins the box's MUR "last one" animal, then the box refills.
// Rarity follows how threatened or iconic the animal is. Card art is the
// animal's icon image; card slugs equal the materi slug, so cards link back.

import { faunaJournals, type FaunaJournal } from "./fauna-journals";
import { faunaImages } from "./fauna-images";

export type KujiRarity = "N" | "R" | "SR" | "SSR" | "UR" | "MUR";

export type KujiAnimal = {
    slug: string;
    name: string;
    scientificName: string;
    rarity: KujiRarity;
    /** Tickets per round (ignored for the MUR last-one prize). */
    tickets: number;
    habitat: string;
    /** Path under /public. */
    image: string;
    source: FaunaJournal;
};

export type KujiBox = {
    slug: string;
    title: string;
    category: string;
    description: string;
    /** Path under /public (the last-one animal's cover). */
    image: string;
    animals: KujiAnimal[];
};

const TICKETS: Record<KujiRarity, number> = {
    UR: 2,
    SSR: 6,
    SR: 12,
    N: 20,
    R: 0,
    MUR: 1,
};

/** [box slug, title, category, description, animals highest tier first]. */
const boxes: Array<
    [string, string, string, string, Array<[string, KujiRarity]>]
> = [
    [
        "box-aves",
        "Aves",
        "Burung",
        "Burung-burung dilindungi Nusantara, dari maleo sampai jalak putih.",
        [
            ["fauna-jalak-putih", "MUR"],
            ["fauna-mentok-rimba", "UR"],
            ["fauna-enggang-cula-papan", "SSR"],
            ["fauna-maleo-gunung-waigeo", "SR"],
            ["fauna-astrapia-namdur", "N"],
        ],
    ],
    [
        "box-reptil",
        "Reptil",
        "Reptil",
        "Kura-kura, penyu, kadal, dan sang naga purba dari Nusa Tenggara.",
        [
            ["fauna-komodo", "MUR"],
            ["fauna-biuku-beluku", "UR"],
            ["fauna-labi-labi-moncong-babi", "SSR"],
            ["fauna-penyu-bromo", "SR"],
            ["fauna-soa-payung", "N"],
        ],
    ],
    [
        "box-pisces",
        "Pisces",
        "Ikan",
        "Dari ikan purba Sulawesi hingga permata merah Sungai Kapuas.",
        [
            ["fauna-ikan-raja-laut", "MUR"],
            ["fauna-pari-gergaji-lancip", "UR"],
            ["fauna-arwana-super-red", "SSR"],
            ["fauna-ikan-balashark", "SR"],
            ["fauna-wader-goa", "N"],
        ],
    ],
    [
        "box-amfibi",
        "Amfibi",
        "Amfibi",
        "Katak-katak unik, dari penghuni serasah hingga penerbang tajuk hutan.",
        [
            ["fauna-kodok-merah", "MUR"],
            ["fauna-katak-kepala-pipih", "UR"],
            ["fauna-katak-terbang-wallace", "SSR"],
            ["fauna-katak-bertanduk-jawa", "SR"],
            ["fauna-katak-pohon-bibir-putih", "N"],
        ],
    ],
    [
        "box-invertebrata",
        "Invertebrata",
        "Invertebrata",
        "Kima raksasa, kepiting kelapa, kupu-kupu surga, dan fosil hidup laut.",
        [
            ["fauna-kima-raksasa", "MUR"],
            ["fauna-ketam-kenari", "UR"],
            ["fauna-kupu-kupu-sayap-burung-surga", "SSR"],
            ["fauna-nautilus-berongga", "SR"],
            ["fauna-belangkas-padi", "N"],
        ],
    ],
];

const bySlug = new Map(faunaJournals.map((entry) => [entry.slug, entry]));

export const kujiBoxes: KujiBox[] = boxes.map(
    ([slug, title, category, description, animals]) => {
        const lastOne = animals.find(([, rarity]) => rarity === "MUR")!;
        return {
            slug,
            title,
            category,
            description,
            image: faunaImages[lastOne[0]].cover,
            animals: animals.map(([animalSlug, rarity]) => {
                const source = bySlug.get(animalSlug);
                if (!source) throw new Error(`Unknown materi ${animalSlug}`);
                return {
                    slug: source.slug,
                    name: source.title,
                    scientificName: source.scientificName,
                    rarity,
                    tickets: TICKETS[rarity],
                    habitat: source.origin,
                    image: faunaImages[source.slug].icon,
                    source,
                };
            }),
        };
    },
);

/** FaunaDex description: fun fact, IUCN status and protection. */
export function kujiDescription(animal: KujiAnimal) {
    const { funFact, iucn, protection } = animal.source;
    return `${funFact} Status IUCN: ${iucn}. Status di Indonesia: ${protection}.`;
}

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
