// EcoKuji ticket boxes, ported from the original FaunaHeaven web app.
// Each box holds 40 tickets (UR 2, SSR 4, SR 8, R 12, N 14). Whoever draws
// the final ticket also wins the box's MUR "last one" prize, then the box
// refills for the next round.

export type KujiRarity = "N" | "R" | "SR" | "SSR" | "UR" | "MUR";

export type KujiAnimal = {
    slug: string;
    name: string;
    scientificName: string;
    rarity: KujiRarity;
    /** Tickets per round (ignored for the MUR last-one prize). */
    tickets: number;
    status: string;
    fact: string;
    habitat: string;
    threat: string;
};

export type KujiBox = {
    slug: string;
    title: string;
    category: string;
    description: string;
    /** Unsplash photo id (placeholder; replace via /admin). */
    photo: string;
    animals: KujiAnimal[];
};

const statusLabels: Record<string, string> = {
    "Critically Endangered": "Kritis (Critically Endangered)",
    Endangered: "Terancam Punah (Endangered)",
    Vulnerable: "Rentan (Vulnerable)",
    "Least Concern": "Risiko Rendah (Least Concern)",
};

/** FaunaDex description: fact, IUCN status and main threat. */
export function kujiDescription(animal: KujiAnimal) {
    return `${animal.fact} Status IUCN: ${statusLabels[animal.status] ?? animal.status}. Ancaman utama: ${animal.threat}`;
}

export const kujiBoxes: KujiBox[] = [
    {
        slug: "kuji-mamalia",
        title: "Mamalia",
        category: "Mamalia",
        description: "Dari badak bercula satu hingga paus raksasa penjaga samudra.",
        photo: "photo-1549366021-9f761d450615",
        animals: [
            { slug: "satwa-badak-jawa", name: "Badak Jawa", scientificName: "Rhinoceros sondaicus", rarity: "UR", tickets: 2, status: "Critically Endangered", fact: "Mamalia terlangka di dunia, dikenali dari satu cula kecilnya.", habitat: "Taman Nasional Ujung Kulon", threat: "Populasi rentan penyakit dan inbreeding." },
            { slug: "satwa-harimau-sumatra", name: "Harimau Sumatra", scientificName: "Panthera tigris sumatrae", rarity: "SSR", tickets: 4, status: "Critically Endangered", fact: "Subspesies harimau terkecil dengan loreng paling rapat.", habitat: "Hutan tropis dataran rendah Sumatra", threat: "Deforestasi dan jerat pemburu gelap." },
            { slug: "satwa-bekantan", name: "Bekantan", scientificName: "Nasalis larvatus", rarity: "SR", tickets: 8, status: "Endangered", fact: "Primata berhidung panjang dan perenang handal.", habitat: "Hutan riparian dan mangrove", threat: "Konversi mangrove menjadi tambak." },
            { slug: "satwa-rusa-bawean", name: "Rusa Bawean", scientificName: "Axis kuhlii", rarity: "R", tickets: 12, status: "Vulnerable", fact: "Rusa endemik berukuran kecil yang sangat gesit.", habitat: "Hutan sekunder Pulau Bawean", threat: "Kehilangan habitat." },
            { slug: "satwa-kancil", name: "Kancil", scientificName: "Tragulus kanchil", rarity: "N", tickets: 14, status: "Least Concern", fact: "Mamalia kuku belah terkecil di dunia.", habitat: "Hutan tropis lebat", threat: "Perburuan konsumsi lokal." },
            { slug: "satwa-paus-biru", name: "Paus Biru", scientificName: "Balaenoptera musculus", rarity: "MUR", tickets: 1, status: "Endangered", fact: "Mamalia laut raksasa, hewan terbesar yang pernah hidup di Bumi.", habitat: "Samudra lepas", threat: "Polusi suara laut." },
        ],
    },
    {
        slug: "kuji-aves",
        title: "Aves",
        category: "Burung",
        description: "Burung-burung endemik Nusantara, dari Jalak Bali sampai Cendrawasih.",
        photo: "photo-1444464666168-49d633b86797",
        animals: [
            { slug: "satwa-jalak-bali", name: "Jalak Bali", scientificName: "Leucopsar rothschildi", rarity: "UR", tickets: 2, status: "Critically Endangered", fact: "Burung endemik Bali bersayap putih bersih dengan pelipis biru.", habitat: "Taman Nasional Bali Barat", threat: "Perdagangan burung kicau." },
            { slug: "satwa-elang-jawa", name: "Elang Jawa", scientificName: "Nisaetus bartelsi", rarity: "SSR", tickets: 4, status: "Endangered", fact: "Burung pemangsa endemik Jawa, inspirasi lambang negara Garuda.", habitat: "Hutan primer dan pegunungan Jawa", threat: "Deforestasi dan penangkapan ilegal." },
            { slug: "satwa-rangkong-gading", name: "Rangkong Gading", scientificName: "Rhinoplax vigil", rarity: "SR", tickets: 8, status: "Critically Endangered", fact: "Memiliki helm (casque) paruh yang sangat padat dan keras.", habitat: "Hutan primer Kalimantan dan Sumatra", threat: "Perburuan paruh (gading merah)." },
            { slug: "satwa-kakatua-raja", name: "Kakatua Raja", scientificName: "Probosciger aterrimus", rarity: "R", tickets: 12, status: "Least Concern", fact: "Kakatua hitam raksasa dengan pipi merah yang bisa berubah warna.", habitat: "Hutan hujan dataran rendah Papua", threat: "Penangkapan untuk peliharaan." },
            { slug: "satwa-burung-gereja", name: "Burung Gereja", scientificName: "Passer montanus", rarity: "N", tickets: 14, status: "Least Concern", fact: "Sangat adaptif dan sering bersarang di atap rumah.", habitat: "Permukiman di seluruh Indonesia", threat: "Polusi udara kota." },
            { slug: "satwa-cendrawasih", name: "Cendrawasih", scientificName: "Paradisaeidae", rarity: "MUR", tickets: 1, status: "Least Concern", fact: "Dijuluki burung surga karena bulu jantannya yang sangat indah.", habitat: "Hutan Papua", threat: "Perburuan bulu eksotis." },
        ],
    },
    {
        slug: "kuji-reptilia",
        title: "Reptilia",
        category: "Reptil",
        description: "Penyu, buaya, ular, dan sang naga purba dari Nusa Tenggara.",
        photo: "photo-1511497584788-876760111969",
        animals: [
            { slug: "satwa-penyu-sisik", name: "Penyu Sisik", scientificName: "Eretmochelys imbricata", rarity: "UR", tickets: 2, status: "Critically Endangered", fact: "Pembersih karang alami pemakan spons beracun.", habitat: "Terumbu karang tropis dangkal", threat: "Cangkangnya diburu untuk perhiasan." },
            { slug: "satwa-buaya-muara", name: "Buaya Muara", scientificName: "Crocodylus porosus", rarity: "SSR", tickets: 4, status: "Least Concern", fact: "Reptil terbesar di dunia yang masih hidup saat ini.", habitat: "Muara sungai, rawa, dan pesisir", threat: "Konflik dengan manusia dan hilangnya rawa." },
            { slug: "satwa-sanca-kembang", name: "Sanca Kembang", scientificName: "Malayopython reticulatus", rarity: "SR", tickets: 8, status: "Least Concern", fact: "Ular terpanjang di dunia dan perenang yang sangat andal.", habitat: "Hutan tropis dekat sumber air", threat: "Perburuan untuk kulitnya." },
            { slug: "satwa-biawak-air", name: "Biawak Air", scientificName: "Varanus salvator", rarity: "R", tickets: 12, status: "Least Concern", fact: "Kadal perenang oportunis yang memakan bangkai dan hewan kecil.", habitat: "Sungai, rawa, dan selokan", threat: "Ditangkap untuk perdagangan." },
            { slug: "satwa-tokek-rumah", name: "Tokek Rumah", scientificName: "Gekko gecko", rarity: "N", tickets: 14, status: "Least Concern", fact: "Kadal malam yang bisa menempel kuat di dinding.", habitat: "Hutan sekunder dan permukiman", threat: "Perburuan akibat mitos obat." },
            { slug: "satwa-komodo", name: "Komodo", scientificName: "Varanus komodoensis", rarity: "MUR", tickets: 1, status: "Vulnerable", fact: "Kadal purba raksasa berliur racun, endemik Indonesia.", habitat: "Taman Nasional Komodo", threat: "Berkurangnya mangsa akibat perburuan manusia." },
        ],
    },
    {
        slug: "kuji-pisces",
        title: "Pisces",
        category: "Ikan",
        description: "Raksasa laut yang jinak hingga permata air tawar Kalimantan.",
        photo: "photo-1544551763-46a013bb70d5",
        animals: [
            { slug: "satwa-hiu-paus", name: "Hiu Paus", scientificName: "Rhincodon typus", rarity: "UR", tickets: 2, status: "Endangered", fact: "Ikan terbesar di lautan, pemakan plankton yang jinak.", habitat: "Perairan pelagis tropis", threat: "Tertabrak kapal niaga." },
            { slug: "satwa-pari-manta", name: "Pari Manta", scientificName: "Mobula birostris", rarity: "SSR", tickets: 4, status: "Endangered", fact: "Pari raksasa dengan otak terbesar di antara ikan.", habitat: "Terumbu karang dan laut terbuka", threat: "Perburuan insang." },
            { slug: "satwa-ikan-napoleon", name: "Ikan Napoleon", scientificName: "Cheilinus undulatus", rarity: "SR", tickets: 8, status: "Endangered", fact: "Ikan karang raksasa yang bisa berganti jenis kelamin.", habitat: "Terumbu karang tropis", threat: "Penangkapan merusak (bom dan racun)." },
            { slug: "satwa-kuda-laut", name: "Kuda Laut", scientificName: "Hippocampus spp.", rarity: "R", tickets: 12, status: "Vulnerable", fact: "Sang jantanlah yang mengandung dan melahirkan anak.", habitat: "Padang lamun dan terumbu karang", threat: "Diambil untuk akuarium hias." },
            { slug: "satwa-ikan-badut", name: "Ikan Badut", scientificName: "Amphiprion ocellaris", rarity: "N", tickets: 14, status: "Least Concern", fact: "Memiliki lendir yang kebal dari sengatan anemon laut.", habitat: "Anemon laut di terumbu karang", threat: "Penangkapan berlebih untuk ikan hias." },
            { slug: "satwa-arwana-super-red", name: "Arwana Super Red", scientificName: "Scleropages formosus", rarity: "MUR", tickets: 1, status: "Endangered", fact: "Ikan purba air tawar dengan warna merah menyala.", habitat: "Sungai Kapuas dan rawa Kalimantan", threat: "Perdagangan peliharaan ilegal." },
        ],
    },
    {
        slug: "kuji-amphibia",
        title: "Amphibia",
        category: "Amfibi",
        description: "Katak-katak unik, dari bio-indikator gunung hingga penerbang tajuk hutan.",
        photo: "photo-1473448912268-2022ce9509d8",
        animals: [
            { slug: "satwa-katak-darah", name: "Katak Darah", scientificName: "Leptophryne cruentata", rarity: "UR", tickets: 2, status: "Critically Endangered", fact: "Katak endemik bercorak merah darah menyala.", habitat: "Taman Nasional Gunung Gede Pangrango, Jawa Barat", threat: "Letusan gunung api dan penyakit jamur mematikan." },
            { slug: "satwa-katak-tanduk", name: "Katak Tanduk", scientificName: "Megophrys nasuta", rarity: "SSR", tickets: 4, status: "Least Concern", fact: "Berkamuflase seperti daun kering dengan tonjolan mirip tanduk di atas matanya.", habitat: "Hutan hujan primer Kalimantan", threat: "Perdagangan satwa eksotis." },
            { slug: "satwa-katak-pohon", name: "Katak Pohon", scientificName: "Rhacophoridae", rarity: "SR", tickets: 8, status: "Least Concern", fact: "Bisa melompat dan menempel di daun basah berkat bantalan lengket di jarinya.", habitat: "Pepohonan dan tajuk hutan tropis", threat: "Penebangan hutan." },
            { slug: "satwa-kodok-lembu", name: "Kodok Lembu", scientificName: "Lithobates catesbeianus", rarity: "R", tickets: 12, status: "Least Concern", fact: "Suaranya menggelegar mirip lenguhan anak lembu.", habitat: "Perairan tenang dan lahan basah", threat: "Spesies invasif." },
            { slug: "satwa-bangkong-kolong", name: "Bangkong Kolong", scientificName: "Duttaphrynus melanostictus", rarity: "N", tickets: 14, status: "Least Concern", fact: "Banyak ditemukan bersembunyi di bawah batu atau kayu lapuk.", habitat: "Lingkungan lembap", threat: "Pencemaran air." },
            { slug: "satwa-katak-terbang-wallace", name: "Katak Terbang Wallace", scientificName: "Rhacophorus nigropalmatus", rarity: "MUR", tickets: 1, status: "Least Concern", fact: "Selaput jarinya sangat lebar sehingga bisa melayang antarpohon.", habitat: "Hutan hujan lebat Sumatra dan Kalimantan", threat: "Pembalakan liar." },
        ],
    },
    {
        slug: "kuji-invertebrata",
        title: "Invertebrata",
        category: "Invertebrata",
        description: "Kupu-kupu raksasa, kepiting kelapa, dan si penipu cantik berkedok anggrek.",
        photo: "photo-1473973266408-ed4e27abdd47",
        animals: [
            { slug: "satwa-kupu-goliath", name: "Kupu Goliath", scientificName: "Ornithoptera goliath", rarity: "UR", tickets: 2, status: "Vulnerable", fact: "Kupu-kupu terbesar kedua di dunia yang rentan terhadap perubahan suhu.", habitat: "Hutan primer dataran tinggi Papua", threat: "Diburu kolektor." },
            { slug: "satwa-ketam-kenari", name: "Ketam Kenari", scientificName: "Birgus latro", rarity: "SSR", tickets: 4, status: "Vulnerable", fact: "Artropoda darat terbesar di dunia; capitnya bisa memecah batok kelapa.", habitat: "Pulau kecil dengan pohon kelapa", threat: "Dikonsumsi manusia." },
            { slug: "satwa-kalajengking-hutan", name: "Kalajengking Hutan", scientificName: "Heterometrus spp.", rarity: "SR", tickets: 8, status: "Least Concern", fact: "Memancarkan cahaya kebiruan saat disinari sinar UV.", habitat: "Celah bebatuan dan serasah hutan", threat: "Perdagangan peliharaan." },
            { slug: "satwa-bintang-laut", name: "Bintang Laut", scientificName: "Asteroidea", rarity: "R", tickets: 12, status: "Least Concern", fact: "Tidak memiliki otak atau darah, dan mampu menumbuhkan lengannya yang putus.", habitat: "Dasar terumbu karang dangkal", threat: "Polusi air laut." },
            { slug: "satwa-kumbang-badak", name: "Kumbang Badak", scientificName: "Oryctes rhinoceros", rarity: "N", tickets: 14, status: "Least Concern", fact: "Mampu mengangkat beban 850 kali lipat berat tubuhnya sendiri.", habitat: "Pohon lapuk dan perkebunan", threat: "Diberantas sebagai hama." },
            { slug: "satwa-belalang-anggrek", name: "Belalang Anggrek", scientificName: "Hymenopus coronatus", rarity: "MUR", tickets: 1, status: "Least Concern", fact: "Kaki dan warnanya menyerupai bunga anggrek untuk menipu mangsa.", habitat: "Hutan tropis berbunga", threat: "Diambil untuk peliharaan eksotis." },
        ],
    },
];
