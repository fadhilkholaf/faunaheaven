// Cover and icon images for each materi, served from /public.
// Paths are as uploaded (with spaces); `publicUrl` encodes them for the web.

export const faunaImages: Record<string, { cover: string; icon: string }> = {
    // Aves
    "fauna-maleo-gunung-waigeo": { cover: "cover/burung/maleo gunung cover.jpg", icon: "icon/burung/maleo gunung.webp" },
    "fauna-enggang-cula-papan": { cover: "cover/burung/enggang cula.jpeg", icon: "icon/burung/enggang cula.webp" },
    "fauna-jalak-putih": { cover: "cover/burung/jalak putih cover.jpg", icon: "icon/burung/jalak putih.webp" },
    "fauna-astrapia-namdur": { cover: "cover/burung/burung namdur cover.jpeg", icon: "icon/burung/burung namdur.webp" },
    "fauna-mentok-rimba": { cover: "cover/burung/mentok rimba cover.jpg", icon: "icon/burung/mentok rimba.webp" },
    // Reptil
    "fauna-labi-labi-moncong-babi": { cover: "cover/reptil/labi labi moncong babi.jpeg", icon: "icon/reptil/labi labi moncong babi.jpg" },
    "fauna-biuku-beluku": { cover: "cover/reptil/beluku.jpg", icon: "icon/reptil/beluku.jpg" },
    "fauna-penyu-bromo": { cover: "cover/reptil/penyu bromo.jpeg", icon: "icon/reptil/penyu bromo.jpg" },
    "fauna-komodo": { cover: "cover/reptil/komodo cover.jpeg", icon: "icon/reptil/komodo.jpg" },
    "fauna-soa-payung": { cover: "cover/reptil/soa payung.jpeg", icon: "icon/reptil/soa payung.jpg" },
    // Pisces
    "fauna-ikan-balashark": { cover: "cover/ikan/ikan balashark.jpeg", icon: "icon/ikan/balashark.jpg" },
    "fauna-wader-goa": { cover: "cover/ikan/wader goa.jpeg", icon: "icon/ikan/wader goa.jpg" },
    "fauna-pari-gergaji-lancip": { cover: "cover/ikan/pari gergaji lancip.jpg", icon: "icon/ikan/pari gergaji lancip.jpg" },
    "fauna-ikan-raja-laut": { cover: "cover/ikan/ikan raja laut.jpeg", icon: "icon/ikan/ikan rajalaut.jpg" },
    "fauna-arwana-super-red": { cover: "cover/ikan/arwana cover.png", icon: "icon/ikan/arwana super red.jpg" },
    // Amfibi
    "fauna-kodok-merah": { cover: "cover/amphibi/kodok merah cover.jpeg", icon: "icon/amphibi/kodok merah.jpg" },
    "fauna-katak-kepala-pipih": { cover: "cover/amphibi/katak kepala pipih cover.jpeg", icon: "icon/amphibi/katak kepala pipih.jpg" },
    "fauna-katak-terbang-wallace": { cover: "cover/amphibi/katak terbang wallace.jpeg", icon: "icon/amphibi/katak terbang wallace.jpg" },
    "fauna-katak-bertanduk-jawa": { cover: "cover/amphibi/katak bertanduk.jpg", icon: "icon/amphibi/katak bertanduk jawa.jpeg" },
    "fauna-katak-pohon-bibir-putih": { cover: "cover/amphibi/katak bibir putih cover.jpeg", icon: "icon/amphibi/katak bibir putih.jpeg" },
    // Invertebrata
    "fauna-ketam-kenari": { cover: "cover/invertebrata/ketam kenari.jpeg", icon: "icon/invertebrata/ketam kenari.jpeg" },
    "fauna-belangkas-padi": { cover: "cover/invertebrata/belangkas padi.jpeg", icon: "icon/invertebrata/belangkas padi.jpeg" },
    "fauna-kima-raksasa": { cover: "cover/invertebrata/kima raksasa.jpeg", icon: "icon/invertebrata/kima raksasa.jpeg" },
    "fauna-kupu-kupu-sayap-burung-surga": { cover: "cover/invertebrata/kupu kupu sayap burung surga.jpeg", icon: "icon/invertebrata/kupu kupu sayap burung surga.jpeg" },
    "fauna-nautilus-berongga": { cover: "cover/invertebrata/nautilus berongga.webp", icon: "icon/invertebrata/nautillus berongga.jpeg" },
};

/** "cover/burung/jalak putih.jpg" -> "/cover/burung/jalak%20putih.jpg" */
export const publicUrl = (path: string) => encodeURI(`/${path}`);
