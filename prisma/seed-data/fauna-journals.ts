// Journal articles + quizzes about protected Indonesian fauna.
// Source: "kuis materi fauna heaven" (materi, fun fact, materi pengingat, kuis).
// `answer` is the 0-based index of the correct option (A=0, B=1, C=2, D=3).

export type FaunaQuizQuestion = {
    question: string;
    options: [string, string, string, string];
    answer: 0 | 1 | 2 | 3;
};

export type FaunaJournal = {
    slug: string;
    title: string;
    scientificName: string;
    group: "Aves" | "Reptil" | "Pisces" | "Amfibi" | "Invertebrata";
    origin: string;
    iucn: string;
    protection: string;
    paragraphs: string[];
    funFact: string;
    recap: string;
    /** Unsplash photo id (placeholder per animal group; replace via /admin). */
    photo: string;
    questions: FaunaQuizQuestion[];
};

const PHOTO = {
    bird: "photo-1444464666168-49d633b86797",
    seaTurtle: "photo-1518467166778-b88f373ffec7",
    river: "photo-1437482078695-73f5ca6c96e2",
    lizard: "photo-1511497584788-876760111969",
    ocean: "photo-1544551763-46a013bb70d5",
    frog: "photo-1473448912268-2022ce9509d8",
    reef: "photo-1546026423-cc4642628d2b",
    coast: "photo-1500534623283-312aade485b7",
    insect: "photo-1473973266408-ed4e27abdd47",
};

/** Guide to IUCN labels, seeded as FAQ entries: [question, answer]. */
export const iucnGuide: Array<[string, string]> = [
    [
        "Apa arti status Kritis (Critically Endangered / CR)?",
        "Risiko punah di alam liar sangat tinggi dalam waktu dekat.",
    ],
    [
        "Apa arti status Terancam Punah (Endangered / EN)?",
        "Populasinya menyusut drastis dan berisiko tinggi punah.",
    ],
    [
        "Apa arti status Rentan (Vulnerable / VU)?",
        "Berisiko tinggi terancam punah jika ancaman terhadap habitat atau perburuan terus berlanjut.",
    ],
    [
        "Apa arti status Risiko Rendah (Least Concern / LC)?",
        "Populasi globalnya masih relatif stabil, tetapi di Indonesia tetap dilindungi ketat karena endemik atau rawan perburuan lokal.",
    ],
    [
        "Apa arti status Kurang Data (DD) dan Belum Dievaluasi (NE)?",
        "Data populasi globalnya masih terbatas di IUCN, namun satwa tersebut sudah dilindungi hukum di Indonesia.",
    ],
];

export const faunaJournals: FaunaJournal[] = [
    // ───────────────────────────── 1. Aves ─────────────────────────────
    {
        slug: "fauna-maleo-gunung-waigeo",
        title: "Maleo gunung & Maleo waigeo",
        scientificName: "Aepypodius arfakianus & Aepypodius bruijnii",
        group: "Aves",
        origin: "Papua dan Pulau Waigeo (Papua Barat Daya)",
        iucn: "Risiko Rendah / Least Concern (Maleo gunung) & Terancam Punah / Endangered (Maleo waigeo)",
        protection: "Dilindungi",
        paragraphs: [
            "Banyak orang mengira semua anak burung harus disuapi induknya sampai bisa terbang, tetapi maleo dari hutan pegunungan Papua dan Waigeo punya cara bertahan hidup yang jauh lebih mandiri. Burung darat berbulu gelap dengan kaki kuat ini memanfaatkan kehangatan alami tanah dan serasah hutan untuk menetaskan telurnya, sehingga anaknya bisa langsung aktif bergerak begitu keluar dari cangkang.",
            "Sayangnya, keunikan cara berkembang biak ini membuat populasinya sangat bergantung pada keutuhan hutan tempat mereka bersarang. Jika hutan pegunungan terganggu atau diburu, anak-anak maleo yang hidup mandiri sejak kecil akan jauh lebih rentan kehilangan tempat berlindung dan sumber makanan.",
        ],
        funFact:
            "Anak burungnya menetas dengan bulu lengkap dan bisa langsung terbang pendek tanpa perlu diajari induknya.",
        recap: "Berasal dari hutan pegunungan Papua dan Pulau Waigeo, maleo gunung berstatus Risiko Rendah sedangkan maleo waigeo Terancam Punah, dan keduanya dilindungi di Indonesia. Burung darat berkaki kuat ini menetaskan telurnya memakai panas alami tanah dan serasah hutan, sehingga anaknya menetas dengan bulu lengkap dan langsung mandiri bisa terbang pendek tanpa disuapi induk. Ancaman utamanya adalah kerusakan hutan pegunungan dan perburuan.",
        photo: PHOTO.bird,
        questions: [
            {
                question: "Dari wilayah manakah maleo gunung dan maleo waigeo berasal?",
                options: ["Sumatra dan Jawa", "Papua dan Pulau Waigeo", "Kalimantan dan Bali", "Sulawesi dan Lombok"],
                answer: 1,
            },
            {
                question: "Bagaimana cara maleo menetaskan telur-telurnya di alam?",
                options: ["Dierami induknya di atas dahan pohon", "Dititipkan di sarang burung lain", "Memanfaatkan panas alami tanah dan serasah hutan", "Disimpan di dalam celah batu karang pantai"],
                answer: 2,
            },
            {
                question: "Apa keunikan anak maleo saat baru menetas dari cangkang?",
                options: ["Berbulu lengkap dan langsung mandiri", "Buta selama dua minggu pertama", "Harus disuapi induknya selama sebulan", "Hanya bisa hidup di perairan dangkal"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan IUCN untuk maleo waigeo?",
                options: ["Risiko Rendah", "Rentan", "Terancam Punah", "Kurang Data"],
                answer: 2,
            },
            {
                question: "Faktor utama yang mengancam kelestarian maleo di alam adalah...",
                options: ["Pencemaran air laut", "Kerusakan hutan pegunungan dan perburuan", "Terjerat jaring nelayan", "Lampu pantai yang terlalu terang"],
                answer: 1,
            },
        ],
    },
    {
        slug: "fauna-enggang-cula-papan",
        title: "Enggang cula & Enggang papan",
        scientificName: "Buceros rhinoceros & Buceros bicornis",
        group: "Aves",
        origin: "Sumatra, Kalimantan, dan Jawa",
        iucn: "Rentan / Vulnerable",
        protection: "Dilindungi",
        paragraphs: [
            "Enggang mudah dikenali dari tubuhnya yang besar serta paruh raksasa dengan struktur menyerupai tanduk di bagian atas. Burung penghuni hutan hujan tropis ini punya kisah keluarga yang sangat unik: saat betina mengerami telur di dalam lubang pohon besar, pintu lubang akan ditutup rapat memakai lumpur dan sisa makanan, lalu hanya disisakan celah kecil tempat pejantan mengantar makanan setiap hari.",
            "Selain setia menjaga keluarganya, enggang juga berjasa besar menyebarkan biji-bijian untuk meregenerasi hutan. Namun, karena mereka membutuhkan pohon tua berukuran besar yang berlubang untuk bersarang, penebangan hutan dan perburuan liar membuat burung ikonik ini semakin sulit berkembang biak.",
        ],
        funFact:
            "Suara kepakan sayapnya saat terbang sangat keras dan berat, mirip suara baling-baling helikopter dari kejauhan.",
        recap: "Burung berparuh besar dengan struktur mirip tanduk (casque) ini berasal dari Sumatra, Kalimantan, dan Jawa, serta berstatus Rentan dan dilindungi. Saat bertelur, betina mengurung diri di lubang pohon tua yang ditutup lumpur dan disuapi pejantan lewat celah kecil, sembari berperan menyebarkan biji hutan. Kepakan sayapnya sangat keras mirip suara helikopter, dan populasinya terancam penebangan pohon tua serta perburuan.",
        photo: PHOTO.bird,
        questions: [
            {
                question: "Di pulau mana sajakah enggang cula dan enggang papan ditemukan di Indonesia?",
                options: ["Papua dan Maluku", "Sumatra, Kalimantan, dan Jawa", "Nusa Tenggara dan Bali", "Sulawesi dan Halmahera"],
                answer: 1,
            },
            {
                question: "Bagaimana perilaku unik enggang betina saat mengerami telurnya?",
                options: ["Membuat sarang dari rumput di tanah", "Mengurung diri di lubang pohon yang ditutup lumpur", "Menitipkan telurnya di pasir pantai", "Mengerami telur sambil terbang"],
                answer: 1,
            },
            {
                question: "Apa peran ekologis penting burung enggang bagi hutan hujan tropis?",
                options: ["Penyebar biji-bijian pohon hutan", "Pemangsa ikan di sungai besar", "Penyerbuk bunga kaktus", "Pengurai bangkai di pesisir"],
                answer: 0,
            },
            {
                question: "Kepakan sayap burung enggang saat terbang sering disamakan dengan suara...",
                options: ["Air terjun", "Baling-baling helikopter", "Guntur pelan", "Seruling bambu"],
                answer: 1,
            },
            {
                question: "Mengapa penebangan pohon tua sangat mengancam kelangsungan hidup enggang?",
                options: ["Pohon tua adalah satu-satunya makanannya", "Mereka butuh lubang di pohon besar untuk bersarang", "Enggang tidak bisa hinggap di pohon muda", "Daun pohon tua melindungi mereka dari hujan"],
                answer: 1,
            },
        ],
    },
    {
        slug: "fauna-jalak-putih",
        title: "Jalak putih",
        scientificName: "Acridotheres melanopterus",
        group: "Aves",
        origin: "Jawa, Madura, Bali, dan Lombok",
        iucn: "Kritis / Critically Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Memiliki bulu putih bersih dengan sentuhan hitam pekat di bagian sayap serta lingkar mata cerah, jalak putih adalah salah satu burung paling menawan yang hidup di hutan terbuka dan area berpepohonan. Di alam liar, burung yang aktif di siang hari ini membantu mengendalikan populasi serangga sekaligus menyebarkan biji buah-buahan kecil.",
            "Ironisnya, keindahan bulu dan kicauannya justru menjadi ancaman terbesar karena banyak diburu untuk diperjualbelikan secara ilegal. Ditambah lagi dengan menyempitnya habitat alami, jalak putih kini dilindungi ketat agar kita tetap bisa melihatnya terbang bebas di alam, bukan terkurung di dalam sangkar.",
        ],
        funFact:
            "Burung ini termasuk satwa yang setia dan sering terlihat mencari makan berpasangan atau dalam kelompok kecil.",
        recap: "Jalak putih berasal dari Jawa, Madura, Bali, dan Lombok dengan status kelangkaan Kritis dan dilindungi negara. Burung berbulu putih bersih dengan ujung sayap hitam ini aktif di siang hari memakan serangga dan buah kecil, serta dikenal setia mencari makan berpasangan atau dalam kelompok kecil. Ancaman terbesarnya adalah perburuan liar untuk perdagangan ilegal dan menyempitnya habitat.",
        photo: PHOTO.bird,
        questions: [
            {
                question: "Apa status kelangkaan jalak putih menurut kategori IUCN?",
                options: ["Risiko Rendah", "Rentan", "Kritis", "Kurang Data"],
                answer: 2,
            },
            {
                question: "Wilayah asal alami jalak putih meliputi pulau-pulau berikut, kecuali...",
                options: ["Jawa", "Bali", "Lombok", "Papua"],
                answer: 3,
            },
            {
                question: "Apa ciri warna bulu yang paling menonjol pada jalak putih?",
                options: ["Hijau zamrud dengan ekor merah", "Putih bersih dengan bagian sayap hitam pekat", "Cokelat berbintik kuning", "Biru tua dengan leher oranye"],
                answer: 1,
            },
            {
                question: "Apa penyebab utama populasi jalak putih menyusut drastis di alam liar?",
                options: ["Perubahan suhu laut dalam", "Perburuan liar untuk diperjualbelikan secara ilegal", "Pencemaran air goa", "Pengeringan hutan mangrove"],
                answer: 1,
            },
            {
                question: "Bagaimana kebiasaan jalak putih saat mencari makan di alam bebas?",
                options: ["Selalu menyendiri di malam hari", "Berpasangan atau dalam kelompok kecil di siang hari", "Menyelam di sungai berarus deras", "Berburu mangsa di dasar laut"],
                answer: 1,
            },
        ],
    },
    {
        slug: "fauna-astrapia-namdur",
        title: "Astrapia cemerlang & Namdur jambul-emas",
        scientificName: "Astrapia splendidissima & Amblyornis macgregoriae",
        group: "Aves",
        origin: "Pegunungan di Papua",
        iucn: "Risiko Rendah / Least Concern",
        protection: "Dilindungi",
        paragraphs: [
            "Jika di dunia manusia ada penari dan seniman dekorasi, di hutan pegunungan Papua ada burung astrapia dan namdur. Pejantan jenis ini memikat pasangannya lewat kilau bulu yang memukau, tarian akrobatik, hingga menata ranting dan benda-benda alami di lantai hutan layaknya panggung seni mini, sembari tetap membantu menyebarkan biji buah hutan.",
            "Pesona warna-warni tersebut bukan sekadar hiasan, melainkan bagian vital dari proses regenerasi mereka di alam liar. Perubahan tutupan hutan dan perburuan untuk diambil bulunya mengancam kelangsungan hidup burung-burung eksotis ini di habitat aslinya.",
        ],
        funFact:
            "Namdur jantan rela menghias \"panggung\" kawinnya dengan buah beri, bunga, hingga benda berwarna cerah demi memikat betina.",
        recap: "Penghuni hutan pegunungan Papua ini berstatus Risiko Rendah secara global namun dilindungi ketat di Indonesia. Pejantannya terkenal memikat betina lewat kilau bulu, tarian akrobatik, serta kebiasaan namdur menghias \"panggung\" kawin dari ranting, bunga, dan buah beri warna-warni, sembari membantu menyebarkan biji hutan. Ancaman utamanya adalah kerusakan tutupan hutan dan perburuan bulu.",
        photo: PHOTO.bird,
        questions: [
            {
                question: "Dari wilayah mana astrapia cemerlang dan namdur jambul-emas berasal?",
                options: ["Pegunungan di Papua", "Rawa gambut Sumatra", "Sabana Nusa Tenggara", "Karst Jawa Tengah"],
                answer: 0,
            },
            {
                question: "Cara unik apa yang dilakukan namdur jantan untuk memikat betina?",
                options: ["Menggali lubang sedalam dua meter", "Menghias panggung ranting dengan bunga dan buah warna-warni", "Mengeluarkan cahaya dari sayapnya", "Menyelam ke dasar danau"],
                answer: 1,
            },
            {
                question: "Selain memikat pasangan, apa peran penting burung-burung ini di hutan?",
                options: ["Menyebarkan biji buah-buahan hutan", "Menggemburkan tanah pesisir", "Membersihkan terumbu karang", "Memangsa tikus sawah"],
                answer: 0,
            },
            {
                question: "Bagaimana status hukum astrapia dan namdur di Indonesia?",
                options: ["Bebas diperjualbelikan", "Dilindungi", "Hanya dilindungi saat musim hujan", "Tidak memiliki aturan perlindungan"],
                answer: 1,
            },
            {
                question: "Ancaman utama terhadap kelestarian burung-burung eksotis Papua ini adalah...",
                options: ["Pembukaan hutan dan perburuan untuk diambil bulunya", "Terjerat jaring pukat harimau", "Pencemaran minyak di laut", "Lampu mercusuar di pantai"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-mentok-rimba",
        title: "Mentok rimba",
        scientificName: "Cairina scutulata",
        group: "Aves",
        origin: "Sumatra",
        iucn: "Kritis / Critically Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Mentok rimba adalah unggas air berukuran besar berbulu gelap yang sangat pemalu, sehingga sering dijuluki sebagai \"hantu baik\" di kawasan rawa berhutan Sumatra. Berbeda dari bebek pada umumnya, ia lebih suka beraktivitas secara diam-diam saat subuh, senja, atau malam hari di perairan hutan yang rimbun dan tenang.",
            "Kawasan rawa dan lahan basah sering dianggap kurang menarik dibanding gunung atau pantai, padahal tempat itulah rumah satu-satunya bagi satwa langka ini. Pengeringan rawa, alih fungsi lahan, dan perburuan membuat keberadaan mentok rimba kini sangat terdesak.",
        ],
        funFact:
            "Berbeda dari bebek biasa yang bersarang di tanah, mentok rimba justru sering bertelur di lubang pohon tinggi di dekat rawa.",
        recap: "Unggas air pemalu dari kawasan rawa berhutan di Sumatra ini berstatus Kritis dan dilindungi. Dijuluki \"hantu baik\" karena aktif diam-diam saat subuh, senja, atau malam hari, mentok rimba unik karena sering bertelur di lubang pohon tinggi dekat rawa. Pengeringan rawa, alih fungsi lahan basah, dan perburuan menjadi ancaman terbesarnya.",
        photo: PHOTO.bird,
        questions: [
            {
                question: "Di pulau manakah habitat asli mentok rimba di Indonesia berada?",
                options: ["Kalimantan", "Sumatra", "Sulawesi", "Bali"],
                answer: 1,
            },
            {
                question: "Mengapa mentok rimba sering dijuluki sebagai \"hantu baik\" di habitatnya?",
                options: ["Bulunya menyala dalam gelap", "Sangat pemalu dan aktif diam-diam saat subuh, senja, atau malam", "Suaranya mirip tangisan manusia", "Hanya muncul saat gerhana bulan"],
                answer: 1,
            },
            {
                question: "Di mana mentok rimba sering meletakkan sarang untuk bertelur?",
                options: ["Di pasir pantai terbuka", "Di lubang pohon tinggi di dekat rawa", "Di dalam goa batu kapur", "Di atas terumbu karang"],
                answer: 1,
            },
            {
                question: "Apa status kelangkaan mentok rimba menurut IUCN?",
                options: ["Kritis", "Risiko Rendah", "Belum Dievaluasi", "Kurang Data"],
                answer: 0,
            },
            {
                question: "Ekosistem utama yang wajib dijaga untuk menyelamatkan mentok rimba adalah...",
                options: ["Padang pasir dan bukit batu", "Rawa berhutan dan lahan basah", "Terumbu karang laut dalam", "Padang sabana kering"],
                answer: 1,
            },
        ],
    },

    // ───────────────────────────── 2. Reptil ─────────────────────────────
    {
        slug: "fauna-labi-labi-moncong-babi",
        title: "Labi-labi moncong babi",
        scientificName: "Carettochelys insculpta",
        group: "Reptil",
        origin: "Papua bagian selatan",
        iucn: "Terancam Punah / Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Hewan air tawar asal selatan Papua ini punya penampilan yang unik karena seolah menggabungkan dua hewan sekaligus: ujung hidungnya memanjang seperti moncong babi, sementara kaki depannya pipih menyerupai sirip dayung penyu. Dengan tempurung yang lebih lunak dibanding kura-kura darat, ia adalah perenang ulung yang memakan tumbuhan air, buah jatuh, serta hewan-hewan kecil di sungai dan rawa.",
            "Keluwesannya berenang di air membantu menjaga keseimbangan ekosistem perairan tawar dan payau. Namun, penangkapan liar untuk dikonsumsi maupun dijadikan satwa peliharaan, ditambah rusaknya tepian sungai tempatnya bertelur, membuat populasinya terus menurun.",
        ],
        funFact:
            "Ia bisa bernapas di bawah permukaan air hanya dengan menyembulkan ujung moncongnya ke atas seperti snorkel.",
        recap: "Berasal dari perairan tawar dan payau Papua bagian selatan, reptil berstatus Terancam Punah dan dilindungi ini memiliki hidung mirip moncong babi serta kaki depan mirip sirip penyu. Ia bernapas di bawah permukaan air dengan menyembulkan ujung moncongnya seperti snorkel, dan terancam oleh penangkapan liar serta rusaknya tepian sungai tempat bertelur.",
        photo: PHOTO.river,
        questions: [
            {
                question: "Di bagian wilayah Indonesia manakah labi-labi moncong babi hidup secara alami?",
                options: ["Jawa bagian barat", "Papua bagian selatan", "Sumatra bagian utara", "Kalimantan bagian timur"],
                answer: 1,
            },
            {
                question: "Apa ciri fisik paling khas dari labi-labi moncong babi?",
                options: ["Memiliki tanduk di atas kepala", "Hidung mirip moncong babi dan kaki depan seperti sirip dayung", "Ekor panjang berduri tajam", "Sisik berwarna merah menyala"],
                answer: 1,
            },
            {
                question: "Bagaimana fungsi ujung hidung memanjang pada labi-labi ini saat berada di air?",
                options: ["Untuk memecah batu karang", "Seperti snorkel untuk bernapas di permukaan air", "Untuk menyemprotkan racun", "Sebagai alat penggali pohon"],
                answer: 1,
            },
            {
                question: "Apa status kelangkaan labi-labi moncong babi di daftar IUCN?",
                options: ["Risiko Rendah", "Terancam Punah", "Kurang Data", "Belum Dievaluasi"],
                answer: 1,
            },
            {
                question: "Aktivitas manusia yang paling mengancam populasi satwa ini adalah...",
                options: ["Penangkapan untuk konsumsi/peliharaan dan kerusakan tepi sungai", "Penebangan pohon pinus pegunungan", "Polusi cahaya di tengah kota", "Perburuan bulu untuk kerajinan"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-biuku-beluku",
        title: "Biuku & Beluku",
        scientificName: "Batagur affinis & Batagur borneoensis",
        group: "Reptil",
        origin: "Sumatra dan Kalimantan",
        iucn: "Kritis / Critically Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Biuku dan beluku adalah kura-kura air berukuran besar dengan tempurung membulat yang hidup di sungai-sungai besar hingga muara berair payau di Sumatra dan Kalimantan. Di alam, mereka memakan tumbuhan air dan sisa materi organik sehingga membantu menjaga kebersihan serta dinamika ekosistem sungai.",
            "Masalahnya, kura-kura besar membutuhkan waktu bertahun-tahun hingga dewasa dan siap berkembang biak. Pengambilan telur secara masif di tepi sungai, penangkapan ilegal, serta pencemaran air membuat populasi biuku dan beluku berada di ujung tanduk.",
        ],
        funFact:
            "Pada musim kawin, warna kepala dan leher pejantan bisa berubah mencolok untuk menarik perhatian betina.",
        recap: "Kura-kura sungai besar asal Sumatra dan Kalimantan ini berstatus Kritis dan dilindungi. Hidup di sungai besar hingga muara payau sebagai pemakan tumbuhan air, pejantannya mengalami perubahan warna mencolok pada kepala dan leher saat musim kawin. Pengambilan telur secara masif di tepi sungai dan penangkapan ilegal membuat populasinya di ujung tanduk.",
        photo: PHOTO.river,
        questions: [
            {
                question: "Di pulau mana sajakah biuku dan beluku dapat ditemukan?",
                options: ["Sumatra dan Kalimantan", "Papua dan Maluku", "Bali dan Lombok", "Sulawesi dan Timor"],
                answer: 0,
            },
            {
                question: "Apa makanan utama biuku dan beluku di ekosistem sungai dan muara?",
                options: ["Tumbuhan air dan materi organik", "Rusa dan babi hutan", "Burung-burung kecil", "Plankton laut dalam"],
                answer: 0,
            },
            {
                question: "Perubahan unik apa yang terjadi pada pejantan saat memasuki musim kawin?",
                options: ["Tempurungnya berubah menjadi lunak", "Warna kepala dan lehernya berubah mencolok", "Ekornya tumbuh memanjang dua kali lipat", "Tubuhnya mengecil setengah ukuran"],
                answer: 1,
            },
            {
                question: "Apa status kelangkaan IUCN bagi biuku dan beluku?",
                options: ["Risiko Rendah", "Rentan", "Kritis", "Kurang Data"],
                answer: 2,
            },
            {
                question: "Mengapa pengambilan telur di tepi sungai sangat fatal bagi populasi kura-kura besar ini?",
                options: ["Mereka butuh waktu bertahun-tahun untuk dewasa dan siap berkembang biak", "Telurnya hanya menetas setiap 50 tahun sekali", "Induknya langsung mati setelah bertelur", "Telurnya tidak bisa menetas di pasir"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-penyu-bromo",
        title: "Penyu bromo",
        scientificName: "Caretta caretta",
        group: "Reptil",
        origin: "Perairan laut dan pesisir pantai Indonesia (terutama Samudra Hindia hingga Indonesia timur)",
        iucn: "Rentan / Vulnerable",
        protection: "Dilindungi",
        paragraphs: [
            "Penyu bromo dikenal dari kepalanya yang relatif besar dengan rahang kuat serta tempurung berwarna cokelat kemerahan. Satwa laut ini mampu mengarungi samudra hingga ribuan kilometer dan memakan berbagai hewan bercangkang di dasar laut untuk menjaga keseimbangan rantai makanan bahari, sebelum akhirnya kembali ke pantai berpasir untuk bertelur.",
            "Perjalanan hidup penyu ini penuh rintangan, mulai dari terjerat jaring nelayan, menelan sampah plastik, hingga pencurian telur di pantai. Bahkan, cahaya lampu bangunan yang terlalu terang di pesisir dapat membingungkan anak penyu yang baru menetas sehingga tersesat menjauhi laut.",
        ],
        funFact:
            "Induk betina selalu berusaha kembali bertelur ke kawasan pantai yang sama dengan tempat ia dulu menetas.",
        recap: "Penyu laut berkepala besar dengan karapas cokelat kemerahan ini menjelajahi perairan Indonesia, berstatus Rentan dan dilindungi. Induk betina selalu berusaha kembali bertelur ke pantai tempat ia dulu menetas, sementara ancaman utamanya adalah jaring nelayan, sampah plastik, pencurian telur, dan cahaya lampu pantai yang membuat tukik tersesat.",
        photo: PHOTO.seaTurtle,
        questions: [
            {
                question: "Apa ciri fisik yang membedakan penyu bromo dari penyu lainnya?",
                options: ["Kepala relatif besar dengan rahang kuat dan karapas cokelat kemerahan", "Tempurung transparan tanpa sisik", "Moncong panjang bergerigi tajam", "Tubuh berwarna putih polos"],
                answer: 0,
            },
            {
                question: "Ke manakah induk penyu bromo betina akan kembali saat tiba waktunya bertelur?",
                options: ["Ke dasar palung laut dalam", "Ke kawasan pantai yang sama dengan tempat ia menetas", "Ke muara sungai berair tawar", "Ke atas dahan hutan mangrove"],
                answer: 1,
            },
            {
                question: "Apa dampak lampu bangunan yang terlalu terang di pantai bagi anak penyu (tukik)?",
                options: ["Membantu tukik tumbuh lebih cepat", "Membuat tukik bingung dan tersesat menjauhi laut", "Melindungi tukik dari kepiting", "Membuat cangkang tukik lebih keras"],
                answer: 1,
            },
            {
                question: "Apa status kelangkaan penyu bromo menurut IUCN?",
                options: ["Rentan", "Risiko Rendah", "Kurang Data", "Belum Dievaluasi"],
                answer: 0,
            },
            {
                question: "Berikut ini adalah ancaman utama bagi penyu bromo di laut, kecuali...",
                options: ["Terjerat alat tangkap nelayan", "Menelan sampah plastik", "Pencurian telur di pantai", "Kekurangan rumput sabana"],
                answer: 3,
            },
        ],
    },
    {
        slug: "fauna-komodo",
        title: "Komodo",
        scientificName: "Varanus komodoensis",
        group: "Reptil",
        origin: "Nusa Tenggara Timur (Pulau Komodo, Rinca, Flores, Gili Motang, dan Padar)",
        iucn: "Terancam Punah / Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Komodo adalah kadal terbesar di dunia yang hanya hidup secara alami di beberapa pulau di Nusa Tenggara Timur. Sebagai predator puncak di habitatnya, komodo berperan menjaga keseimbangan populasi mangsa seperti rusa dan babi hutan agar ekosistem sabana tetap sehat.",
            "Meski terlihat garang dan kuat, komodo tetap terancam oleh perubahan iklim, berkurangnya hewan mangsa, serta menyempitnya habitat akibat aktivitas manusia.",
        ],
        funFact:
            "Komodo bisa mencium bau mangsa atau bangkai dari jarak hingga 4–9 kilometer hanya dengan menjulurkan lidahnya yang bercabang untuk menangkap partikel bau di udara.",
        recap: "Kadal terbesar di dunia asal Nusa Tenggara Timur (Pulau Komodo, Rinca, Flores, Gili Motang, dan Padar) ini berstatus Terancam Punah dan dilindungi. Sebagai predator puncak di sabana, komodo dapat mencium bau mangsa dari jarak 4–9 kilometer lewat lidah bercabangnya, dan kini terancam oleh perubahan iklim serta berkurangnya hewan mangsa.",
        photo: PHOTO.lizard,
        questions: [
            {
                question: "Di provinsi manakah habitat alami komodo berada?",
                options: ["Nusa Tenggara Barat", "Nusa Tenggara Timur", "Sulawesi Selatan", "Maluku Utara"],
                answer: 1,
            },
            {
                question: "Seberapa jauh komodo dapat mendeteksi bau mangsa atau bangkai di udara?",
                options: ["Maksimal 10 meter", "Sekitar 100 meter", "Hingga 4–9 kilometer", "Lebih dari 100 kilometer"],
                answer: 2,
            },
            {
                question: "Organ tubuh apa yang digunakan komodo untuk menangkap partikel bau di udara?",
                options: ["Ekornya yang panjang", "Lidahnya yang bercabang", "Cakar kaki depannya", "Sisik di punggungnya"],
                answer: 1,
            },
            {
                question: "Apa peran komodo dalam rantai makanan di ekosistem sabana?",
                options: ["Predator puncak yang menjaga keseimbangan populasi mangsa", "Penyerbuk bunga hutan", "Pemakan tumbuhan air", "Penyaring air laut"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan komodo menurut kategori IUCN?",
                options: ["Risiko Rendah", "Terancam Punah", "Kurang Data", "Belum Dievaluasi"],
                answer: 1,
            },
        ],
    },
    {
        slug: "fauna-soa-payung",
        title: "Soa payung",
        scientificName: "Chlamydosaurus kingii",
        group: "Reptil",
        origin: "Papua bagian selatan",
        iucn: "Risiko Rendah / Least Concern",
        protection: "Dilindungi",
        paragraphs: [
            "Soa payung adalah kadal unik penghuni hutan sabana di Papua yang memiliki lipatan kulit lebar di sekitar lehernya. Saat merasa terancam atau ingin menakuti lawan, ia akan membuka mulut lebar-lebar sambil membentangkan lipatan kulit tersebut hingga tampak seperti payung raksasa di kepalanya.",
            "Di alam, kadal pemakan serangga dan hewan kecil ini membantu mengendalikan populasi hama alami. Sayangnya, penampilannya yang nyentrik sering membuat soa payung diburu untuk dijadikan hewan peliharaan eksotis secara ilegal.",
        ],
        funFact:
            "Ketika kabur dari bahaya, soa payung bisa berdiri dan berlari kencang hanya menggunakan dua kaki belakangnya sambil membentangkan \"payung\" di lehernya.",
        recap: "Kadal unik penghuni hutan sabana Papua bagian selatan ini berstatus Risiko Rendah namun dilindungi di Indonesia. Saat terancam, ia membentangkan lipatan kulit di lehernya hingga tampak seperti payung besar dan mampu berlari kencang hanya dengan dua kaki belakangnya. Perburuan ilegal untuk dijadikan peliharaan eksotis menjadi ancaman utamanya.",
        photo: PHOTO.lizard,
        questions: [
            {
                question: "Dari wilayah Indonesia manakah soa payung berasal?",
                options: ["Jawa Barat", "Papua bagian selatan", "Sumatra Utara", "Kalimantan Tengah"],
                answer: 1,
            },
            {
                question: "Apa yang dilakukan soa payung saat merasa terancam oleh predator?",
                options: ["Menggulung tubuh seperti bola", "Membuka mulut dan membentangkan lipatan kulit lehernya seperti payung", "Berubah warna menjadi transparan", "Menyelam ke dasar sungai selama berjam-jam"],
                answer: 1,
            },
            {
                question: "Bagaimana cara unik soa payung berlari kencang saat kabur dari bahaya?",
                options: ["Melompat seperti katak", "Berdiri dan berlari hanya menggunakan dua kaki belakangnya", "Meluncur dari atas pohon tinggi", "Merayap mundur"],
                answer: 1,
            },
            {
                question: "Apa makanan utama soa payung di habitat sabananya?",
                options: ["Serangga dan hewan-hewan kecil", "Buah kelapa utuh", "Plankton dan alga", "Rusa dan babi hutan"],
                answer: 0,
            },
            {
                question: "Ancaman utama yang dihadapi soa payung akibat penampilan nyentriknya adalah...",
                options: ["Diburu untuk dijadikan hewan peliharaan eksotis ilegal", "Terjerat jaring ikan laut", "Keracunan limbah tambang emas", "Tersesat akibat lampu pantai"],
                answer: 0,
            },
        ],
    },

    // ───────────────────────────── 3. Pisces ─────────────────────────────
    {
        slug: "fauna-ikan-balashark",
        title: "Ikan balashark",
        scientificName: "Balantiocheilos melanopterus",
        group: "Pisces",
        origin: "Sumatra dan Kalimantan",
        iucn: "Rentan / Vulnerable",
        protection: "Dilindungi",
        paragraphs: [
            "Banyak orang mengenal balashark sebagai ikan hias akuarium berbadan perak ramping dengan tepian sirip berwarna hitam tegas, tetapi sedikit yang sadar populasinya di alam liar sangat terancam. Ikan perenang aktif yang hidup berkelompok di sungai-sungai besar Sumatra dan Kalimantan ini berperan memakan plankton, lumut, dan serangga air kecil.",
            "Statusnya yang populer di perdagangan ikan hias tidak berarti jumlahnya melimpah di sungai. Penurunan kualitas air, perubahan aliran sungai, dan penangkapan berlebih di alam membuat ikan ini harus dilindungi agar tidak punah di habitat aslinya.",
        ],
        funFact:
            "Meski namanya ada kata \"shark\" (hiu), ikan ini sama sekali bukan hiu dan sifatnya justru sangat pemalu serta mudah kaget.",
        recap: "Ikan perenang aktif dari sungai-sungai besar Sumatra dan Kalimantan ini berstatus Rentan dan dilindungi. Berbadan perak ramping dengan tepian sirip hitam tegas, balashark sebenarnya bukan hiu dan bersifat sangat pemalu. Penurunan kualitas air sungai serta penangkapan berlebih untuk perdagangan ikan hias membuat populasinya di alam terancam.",
        photo: PHOTO.river,
        questions: [
            {
                question: "Di sungai pulau mana sajakah ikan balashark hidup secara alami?",
                options: ["Papua dan Sulawesi", "Sumatra dan Kalimantan", "Bali dan Lombok", "Jawa dan Madura"],
                answer: 1,
            },
            {
                question: "Meskipun namanya mengandung kata \"shark\", bagaimana sifat asli ikan balashark?",
                options: ["Predator ganas pemakan ikan besar", "Bukan hiu, sangat pemalu, dan mudah kaget", "Ikan laut dalam yang berbisa", "Hidup menyendiri di dalam goa gelap"],
                answer: 1,
            },
            {
                question: "Apa ciri fisik khas pada sirip ikan balashark?",
                options: ["Berwarna merah menyala", "Memiliki tepian berwarna gelap/hitam mencolok", "Berbentuk bulat seperti kipas", "Bercahaya di tempat gelap"],
                answer: 1,
            },
            {
                question: "Apa status kelangkaan ikan balashark menurut IUCN?",
                options: ["Rentan", "Risiko Rendah", "Kurang Data", "Belum Dievaluasi"],
                answer: 0,
            },
            {
                question: "Faktor utama yang mengancam kelestarian balashark di sungai asalnya adalah...",
                options: ["Penurunan kualitas air sungai dan eksploitasi berlebih", "Penebangan pohon sarang enggang", "Pencurian telur di pasir pantai", "Perburuan cangkang untuk suvenir"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-wader-goa",
        title: "Wader goa",
        scientificName: "Barbodes microps",
        group: "Pisces",
        origin: "Jawa (kawasan karst Gunungkidul dan sekitarnya)",
        iucn: "Rentan / Vulnerable",
        protection: "Dilindungi",
        paragraphs: [
            "Wader goa adalah ikan berukuran kecil yang menjalani seluruh hidupnya di perairan dalam sistem goa karst yang gelap gulita tanpa sinar matahari. Untuk bertahan di lingkungan ekstrem tersebut, tubuhnya memiliki adaptasi khusus yang berbeda dari ikan sungai biasa.",
            "Karena hidup di ruang tertutup di bawah tanah, ekosistem goa sangat rapuh dan bergantung penuh pada aliran air dari permukaan. Pencemaran air tanah serta kerusakan kawasan karst dapat langsung memusnahkan populasi ikan unik ini.",
        ],
        funFact:
            "Karena hidup di kegelapan total, indra peraba dan penciumannya berkembang jauh lebih tajam untuk menggantikan fungsi penglihatan.",
        recap: "Ikan mungil penghuni perairan dalam sistem goa karst di Jawa (Gunungkidul dan sekitarnya) ini berstatus Rentan dan dilindungi. Hidup di kegelapan total tanpa sinar matahari, indra peraba dan penciumannya berkembang sangat tajam menggantikan fungsi mata. Kerusakan kawasan karst dan pencemaran air bawah tanah menjadi ancaman utamanya.",
        photo: PHOTO.river,
        questions: [
            {
                question: "Di ekosistem seperti apa wader goa menghabiskan seluruh hidupnya?",
                options: ["Terumbu karang laut dangkal", "Perairan dalam sistem goa karst yang gelap gulita", "Rawa gambut pesisir", "Sungai berarus deras di pegunungan"],
                answer: 1,
            },
            {
                question: "Wilayah mana di Indonesia yang dikenal sebagai habitat wader goa?",
                options: ["Kawasan karst Gunungkidul, Jawa", "Kepulauan Raja Ampat, Papua", "Danau Sentarum, Kalimantan", "Pulau Komodo, NTT"],
                answer: 0,
            },
            {
                question: "Bagaimana cara wader goa beradaptasi di lingkungan tanpa cahaya matahari?",
                options: ["Mengandalkan indra peraba dan penciuman yang tajam", "Menghasilkan listrik bertegangan tinggi", "Naik ke daratan setiap malam", "Memakan cahaya bintang"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan wader goa menurut IUCN?",
                options: ["Risiko Rendah", "Rentan", "Kurang Data", "Belum Dievaluasi"],
                answer: 1,
            },
            {
                question: "Mengapa ekosistem tempat tinggal wader goa tergolong sangat rapuh?",
                options: ["Suplai air dan makanannya bergantung penuh pada kondisi lingkungan permukaan di atasnya", "Goa sering berpindah tempat", "Ikan ini tidak bisa berenang", "Air goa selalu mendidih di siang hari"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-pari-gergaji-lancip",
        title: "Pari gergaji lancip",
        scientificName: "Anoxypristis cuspidata",
        group: "Pisces",
        origin: "Perairan pesisir dan muara sungai di Indonesia (Sumatra, Kalimantan, Jawa, hingga Papua)",
        iucn: "Terancam Punah / Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Pari gergaji lancip punya ciri fisik yang sangat mencolok berupa moncong panjang pipih dengan deretan gigi tajam di sisi kiri dan kanannya. Ikan yang hidup di perairan pesisir, muara, dan laut dangkal Indonesia ini menggunakan moncong bergeriginya untuk mendeteksi sekaligus melumpuhkan mangsa di dasar perairan.",
            "Sayangnya, bentuk moncong yang unik tersebut justru membuatnya sangat mudah tersangkut dan sulit dilepaskan jika tidak sengaja masuk ke jaring nelayan. Ditambah dengan rusaknya hutan mangrove dan pesisir, populasi pari gergaji kini semakin langka.",
        ],
        funFact:
            "Moncong bergeriginya dipenuhi sensor listrik yang bisa mendeteksi detak jantung mangsa yang bersembunyi di balik pasir.",
        recap: "Penghuni perairan pesisir dan muara di Indonesia ini berstatus Terancam Punah dan dilindungi. Moncong panjang bergeriginya dipenuhi sensor listrik untuk mendeteksi detak jantung mangsa di balik pasir, namun bentuk moncong itu pula yang membuatnya mudah tersangkut jaring nelayan (bycatch) selain ancaman rusaknya mangrove.",
        photo: PHOTO.ocean,
        questions: [
            {
                question: "Di perairan mana pari gergaji lancip biasa hidup?",
                options: ["Danau kawah gunung berapi", "Perairan pesisir, muara, dan laut dangkal", "Goa bawah tanah", "Sungai pegunungan bersuhu dingin"],
                answer: 1,
            },
            {
                question: "Apa fungsi sensor listrik pada moncong bergerigi pari gergaji lancip?",
                options: ["Mendeteksi detak jantung mangsa yang bersembunyi di balik pasir", "Menerangi dasar laut yang gelap", "Menghangatkan air di sekitarnya", "Menarik perhatian burung laut"],
                answer: 0,
            },
            {
                question: "Mengapa pari gergaji sangat rentan mati akibat aktivitas penangkapan ikan?",
                options: ["Moncong bergeriginya sangat mudah tersangkut dan sulit dilepaskan dari jaring", "Tubuhnya langsung hancur jika terkena cahaya", "Ikan ini selalu melompat ke atas kapal", "Tidak memiliki insang"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan pari gergaji lancip di daftar IUCN?",
                options: ["Risiko Rendah", "Terancam Punah", "Kurang Data", "Belum Dievaluasi"],
                answer: 1,
            },
            {
                question: "Selain tersangkut jaring, habitat pesisir apa yang sangat penting bagi kelangsungan hidupnya?",
                options: ["Hutan mangrove dan muara", "Padang sabana", "Hutan pinus dataran tinggi", "Padang lumut tundra"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-ikan-raja-laut",
        title: "Ikan raja laut (Coelacanth Sulawesi)",
        scientificName: "Latimeria menadoensis",
        group: "Pisces",
        origin: "Sulawesi Utara (perairan Manado) hingga perairan Papua",
        iucn: "Rentan / Vulnerable",
        protection: "Dilindungi",
        paragraphs: [
            "Ikan raja laut adalah penghuni perairan laut dalam di sekitar Sulawesi Utara yang sempat dikira sudah punah jutaan tahun lalu bersama dinosaurus. Tubuhnya besar bersisik tebal dengan sirip berdaging yang bentuknya mirip cikal bakal kaki, sehingga sering disebut sebagai \"fosil hidup\" dari zaman purba.",
            "Karena hidup di laut dalam yang gelap dan berkembang biak sangat lambat, ikan ini sangat rentan terhadap penangkapan tidak sengaja oleh jaring laut dalam serta perubahan kondisi laut.",
        ],
        funFact:
            "Sirip ikan ini bergerak secara bergantian (kanan depan bersama kiri belakang), persis seperti gerakan kaki hewan darat saat berjalan.",
        recap: "Ikan laut dalam asal perairan Sulawesi Utara (Manado) hingga Papua ini berstatus Rentan dan dilindungi. Dijuluki \"fosil hidup\" karena sempat dikira punah bersama dinosaurus, sirip berdagingnya bergerak secara bergantian (kanan depan bersama kiri belakang) persis seperti gerakan kaki hewan darat berjalan. Ancaman utamanya adalah jaring laut dalam.",
        photo: PHOTO.ocean,
        questions: [
            {
                question: "Di perairan manakah ikan raja laut pertama kali ditemukan di Indonesia?",
                options: ["Perairan Manado, Sulawesi Utara", "Selat Sunda, Banten", "Pantai Selatan Yogyakarta", "Selat Malaka, Riau"],
                answer: 0,
            },
            {
                question: "Mengapa ikan raja laut dijuluki sebagai \"fosil hidup\"?",
                options: ["Tubuhnya terbuat dari batu karang", "Sempat dikira sudah punah jutaan tahun lalu bersama dinosaurus", "Tidak pernah bergerak sama sekali", "Hanya ditemukan dalam bentuk tulang"],
                answer: 1,
            },
            {
                question: "Apa keunikan gerakan sirip berdaging pada ikan raja laut?",
                options: ["Bergerak memutar seperti baling-baling", "Bergerak bergantian persis seperti gerakan kaki hewan darat berjalan", "Hanya digunakan saat melompat ke udara", "Tidak pernah digerakkan saat berenang"],
                answer: 1,
            },
            {
                question: "Di zona perairan manakah ikan raja laut hidup?",
                options: ["Laut dalam yang gelap", "Sungai berarus deras", "Kolam air tawar dangkal", "Rawa bakau berlumpur"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan ikan raja laut menurut IUCN?",
                options: ["Risiko Rendah", "Rentan", "Kurang Data", "Belum Dievaluasi"],
                answer: 1,
            },
        ],
    },
    {
        slug: "fauna-arwana-super-red",
        title: "Arwana super red (Siluk merah)",
        scientificName: "Scleropages formosus",
        group: "Pisces",
        origin: "Kalimantan Barat (Sungai Kapuas dan Danau Sentarum)",
        iucn: "Risiko Rendah / Least Concern (populasi penangkaran melimpah, namun populasi liar langka & CITES Appendix I)",
        protection: "Dilindungi (untuk tangkapan alam liar)",
        paragraphs: [
            "Ikan primadona dengan sisik besar berkilau kemerahan ini terkenal mahal di dunia ikan hias, tetapi banyak orang belum tahu bahwa arwana tangkapan alam liar berstatus dilindungi ketat. Hidup di sungai berarus tenang dan rawa gambut Kalimantan, ia berperan sebagai predator alami bagi serangga, ikan kecil, dan katak di permukaan air.",
            "Perburuan besar-besaran di masa lalu serta kerusakan hutan rawa gambut membuat populasinya di habitat asli menyusut drastis. Karena itu, arwana yang boleh diperjualbelikan saat ini hanyalah hasil penangkaran resmi bersertifikat, bukan tangkapan langsung dari alam.",
        ],
        funFact:
            "Arwana adalah induk yang sangat protektif—pejantannya akan mengerami dan menjaga telur serta anak-anaknya yang baru menetas di dalam mulutnya sendiri.",
        recap: "Ikan bersisik merah berkilau asal Kalimantan Barat (Sungai Kapuas dan Danau Sentarum) ini berstatus Risiko Rendah secara global berkat penangkaran, namun populasi liarnya langka (CITES Appendix I) dan tangkapan alamnya dilindungi ketat. Pejantannya mengerami telur dan menjaga anak-anaknya di dalam mulut, sementara ancaman di alam adalah perburuan serta kerusakan rawa gambut.",
        photo: PHOTO.river,
        questions: [
            {
                question: "Dari sungai dan danau manakah arwana super red berasal secara alami?",
                options: ["Sungai Kapuas dan Danau Sentarum, Kalimantan Barat", "Sungai Musi, Sumatra Selatan", "Danau Toba, Sumatra Utara", "Sungai Brantas, Jawa Timur"],
                answer: 0,
            },
            {
                question: "Bagaimana cara unik arwana menjaga telur dan anak-anaknya yang baru menetas?",
                options: ["Disembunyikan di balik cangkang kerang", "Pejantan mengerami dan menjaganya di dalam mulutnya sendiri", "Dititipkan di sarang burung air", "Dikubur di dalam pasir tepi sungai"],
                answer: 1,
            },
            {
                question: "Arwana super red jenis apa yang sah dan boleh diperjualbelikan?",
                options: ["Tangkapan langsung dari sungai liar", "Hasil penangkaran resmi bersertifikat", "Hasil pancingan bebas di danau", "Semua jenis tanpa batasan"],
                answer: 1,
            },
            {
                question: "Apa ekosistem asli tempat tinggal arwana super red di Kalimantan?",
                options: ["Sungai berarus tenang dan rawa gambut", "Terumbu karang laut dalam", "Goa karst bawah tanah", "Pantai berombak besar"],
                answer: 0,
            },
            {
                question: "Apa ancaman utama yang membuat populasi arwana liar di alam menyusut drastis?",
                options: ["Perburuan besar-besaran di masa lalu dan kerusakan hutan rawa gambut", "Perubahan warna air laut", "Polusi cahaya di pesisir pantai", "Penebangan pohon di puncak gunung"],
                answer: 0,
            },
        ],
    },

    // ───────────────────────────── 4. Amfibi ─────────────────────────────
    {
        slug: "fauna-kodok-merah",
        title: "Kodok merah (Bangkong serasah)",
        scientificName: "Leptophryne cruentata",
        group: "Amfibi",
        origin: "Jawa Barat (kawasan Gunung Gede Pangrango dan Gunung Halimun Salak)",
        iucn: "Kritis / Critically Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Kodok berukuran mungil asal hutan hujan pegunungan Jawa Barat ini memiliki warna kemerahan mencolok yang kontras dengan tumpukan daun kering di lantai hutan. Di alam, warna terang pada amfibi sering menjadi sinyal peringatan alami, sementara kesehariannya dihabiskan dengan memangsa serangga kecil di lingkungan yang lembap.",
            "Amfibi memiliki kulit yang sangat tipis dan sensitif terhadap perubahan suhu, kelembapan, maupun polusi air—ibarat \"alarm alami\" bagi kesehatan lingkungan. Hilangnya tutupan hutan pegunungan dan pencemaran aliran air menjadi ancaman utama bagi kelestarian kodok merah.",
        ],
        funFact:
            "Ukurannya sangat mungil, rata-rata hanya sekitar 2–4 cm—cukup kecil untuk duduk di atas ujung jari manusia.",
        recap: "Kodok mungil berukuran hanya 2–4 cm asal hutan hujan pegunungan Jawa Barat (Gede Pangrango dan Halimun Salak) ini berstatus Kritis dan dilindungi negara. Warna merahnya mencolok di antara serasah daun, dan kulit tipisnya berfungsi sebagai \"alarm alami\" yang sangat peka terhadap polusi air maupun hilangnya tutupan hutan.",
        photo: PHOTO.frog,
        questions: [
            {
                question: "Di kawasan pegunungan mana kodok merah hidup secara alami?",
                options: ["Gunung Gede Pangrango dan Halimun Salak, Jawa Barat", "Gunung Rinjani, NTB", "Pegunungan Jayawijaya, Papua", "Gunung Kerinci, Jambi"],
                answer: 0,
            },
            {
                question: "Berapa rata-rata ukuran tubuh kodok merah dewasa?",
                options: ["2–4 cm (seujung jari manusia)", "20–25 cm", "50–60 cm", "Lebih dari 1 meter"],
                answer: 0,
            },
            {
                question: "Mengapa amfibi seperti kodok merah sering disebut sebagai \"alarm alami\" lingkungan?",
                options: ["Suaranya sangat keras saat ada gempa", "Kulitnya tipis dan sangat sensitif terhadap polusi serta perubahan kelembapan", "Warnanya berubah menjadi hitam saat hujan", "Selalu muncul di pemukiman warga"],
                answer: 1,
            },
            {
                question: "Apa status kelangkaan kodok merah menurut kategori IUCN?",
                options: ["Risiko Rendah", "Rentan", "Kritis", "Kurang Data"],
                answer: 2,
            },
            {
                question: "Ancaman utama yang mengancam kelestarian kodok merah di habitatnya adalah...",
                options: ["Hilangnya tutupan hutan pegunungan dan pencemaran aliran air", "Terjerat jaring nelayan di laut", "Perburuan cangkang untuk hiasan", "Pengeringan hutan mangrove"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-katak-kepala-pipih",
        title: "Katak kepala pipih kalimantan",
        scientificName: "Barbourula kalimantanensis",
        group: "Amfibi",
        origin: "Kalimantan Barat",
        iucn: "Rentan / Vulnerable",
        protection: "Belum masuk daftar dilindungi (endemik terancam)",
        paragraphs: [
            "Katak langka yang hidup di sungai berarus deras dan dingin di hutan Kalimantan ini punya bentuk tubuh pipih yang membantunya menempel di bebatuan sungai agar tidak terbawa arus. Sebagai pemakan serangga air kecil, keberadaannya sangat bergantung pada air sungai pegunungan yang jernih dan kaya oksigen.",
            "Aktivitas penambangan emas liar, penebangan hutan, dan pendangkalan sungai akibat lumpur menjadi ancaman serius yang membuat habitat katak ini semakin sempit.",
        ],
        funFact:
            "Hewan ini adalah satu-satunya jenis katak di dunia yang diketahui tidak memiliki paru-paru—ia bernapas sepenuhnya melalui permukaan kulitnya.",
        recap: "Katak endemik sungai pegunungan berarus deras di Kalimantan Barat ini berstatus Rentan (belum masuk daftar dilindungi PermenLHK). Tubuhnya pipih agar mudah menempel di bebatuan sungai, dan ia adalah satu-satunya jenis katak di dunia yang tidak memiliki paru-paru sehingga bernapas sepenuhnya lewat kulit. Tambang emas liar dan pendangkalan sungai menjadi ancaman seriusnya.",
        photo: PHOTO.frog,
        questions: [
            {
                question: "Dari provinsi manakah katak kepala pipih kalimantan berasal?",
                options: ["Kalimantan Barat", "Jawa Timur", "Sulawesi Tengah", "Papua Selatan"],
                answer: 0,
            },
            {
                question: "Apa keunikan anatomi luar biasa yang hanya dimiliki katak ini di dunia?",
                options: ["Tidak memiliki paru-paru dan bernapas sepenuhnya lewat kulit", "Memiliki empat pasang kaki", "Punya cangkang keras di punggungnya", "Bisa menyemburkan api kecil"],
                answer: 0,
            },
            {
                question: "Mengapa bentuk tubuh katak ini pipih dan rata?",
                options: ["Agar bisa terbang melayang di udara", "Membantunya menempel di bebatuan agar tidak terbawa arus sungai deras", "Untuk menggali lubang di pasir gurun", "Supaya mudah masuk ke dalam cangkang siput"],
                answer: 1,
            },
            {
                question: "Kondisi sungai seperti apa yang dibutuhkan katak kepala pipih untuk bertahan hidup?",
                options: ["Air keruh berlumpur dan hangat", "Air sungai pegunungan yang jernih, dingin, dan kaya oksigen", "Air laut asin bersuhu tinggi", "Air rawa yang tergenang diam"],
                answer: 1,
            },
            {
                question: "Aktivitas manusia yang paling merusak habitat katak unik ini adalah...",
                options: ["Penambangan emas liar dan pendangkalan sungai akibat lumpur", "Pemasangan lampu di tepi pantai", "Penangkapan ikan dengan pukat laut dalam", "Perburuan bulu untuk kerajinan"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-katak-terbang-wallace",
        title: "Katak terbang Wallace",
        scientificName: "Rhacophorus nigropalmatus",
        group: "Amfibi",
        origin: "Sumatra dan Kalimantan",
        iucn: "Risiko Rendah / Least Concern",
        protection: "Belum masuk daftar dilindungi",
        paragraphs: [
            "Katak berwarna hijau cerah ini tinggal di tajuk pepohonan tinggi di hutan hujan Sumatra dan Kalimantan. Ia memiliki selaput lebar di antara jari-jari kaki dan tangannya yang berfungsi layaknya parasut mini saat melompat dari satu dahan ke dahan lain untuk berburu serangga.",
            "Karena menghabiskan hampir seluruh hidupnya di atas pohon-pohon tinggi, pembukaan lahan dan penebangan hutan secara langsung memutus ruang gerak serta tempat berkembang biaknya.",
        ],
        funFact:
            "Berkat selaput kakinya yang lebar, katak ini mampu melayang di udara sejauh lebih dari 15 meter dalam sekali lompatan.",
        recap: "Katak hijau cerah penghuni tajuk pohon tinggi di hutan hujan Sumatra dan Kalimantan ini berstatus Risiko Rendah (belum masuk daftar dilindungi). Berkat selaput lebar di antara jari-jari kaki dan tangannya yang berfungsi seperti parasut mini, ia mampu melayang sejauh lebih dari 15 meter antar dahan, dan terancam oleh penebangan hutan.",
        photo: PHOTO.frog,
        questions: [
            {
                question: "Di mana katak terbang Wallace menghabiskan sebagian besar hidupnya?",
                options: ["Di dasar sungai berlumpur", "Di tajuk pepohonan tinggi hutan hujan Sumatra dan Kalimantan", "Di dalam goa batu kapur", "Di terumbu karang pesisir"],
                answer: 1,
            },
            {
                question: "Bagian tubuh mana yang digunakan katak ini sebagai \"parasut\" saat melayang?",
                options: ["Lipatan kulit di lehernya", "Selaput lebar di antara jari-jari kaki dan tangannya", "Ekornya yang pipih", "Telinganya yang lebar"],
                answer: 1,
            },
            {
                question: "Seberapa jauh katak terbang Wallace mampu melayang di udara dalam sekali lompatan?",
                options: ["Maksimal 50 cm", "Sekitar 2 meter", "Lebih dari 15 meter", "Hingga 1 kilometer"],
                answer: 2,
            },
            {
                question: "Apa warna dominan tubuh katak terbang Wallace?",
                options: ["Hijau cerah", "Hitam pekat", "Putih polos", "Merah tua berbintik"],
                answer: 0,
            },
            {
                question: "Ancaman utama yang memutus ruang gerak dan tempat berkembang biak katak ini adalah...",
                options: ["Pembukaan lahan dan penebangan pohon tinggi", "Pencemaran minyak di laut lepas", "Pengambilan telur di pasir pantai", "Penangkapan dengan jaring ikan"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-katak-bertanduk-jawa",
        title: "Katak bertanduk Jawa",
        scientificName: "Megophrys montana",
        group: "Amfibi",
        origin: "Jawa",
        iucn: "Risiko Rendah / Least Concern",
        protection: "Belum masuk daftar dilindungi",
        paragraphs: [
            "Katak penghuni lantai hutan pegunungan di Pulau Jawa ini adalah master penyamaran ulung. Warna tubuhnya yang cokelat keabu-abuan lengkap dengan lipatan kulit menyerupai tulang daun dan tonjolan runcing di atas mata membuatnya nyaris mustahil dibedakan dari tumpukan daun kering.",
            "Kemampuan kamuflase tersebut membantunya bersembunyi dari predator sekaligus menyergap serangga yang lewat. Namun, berkurangnya area hutan pegunungan yang lembap membuat ruang hidupnya terus tergerus.",
        ],
        funFact:
            "Saat merasa terancam, katak ini tidak langsung melompat kabur, melainkan mematung total agar dikira sehelai daun gugur.",
        recap: "Penghuni lantai hutan pegunungan di Pulau Jawa ini berstatus Risiko Rendah (belum masuk daftar dilindungi). Tubuhnya cokelat keabu-abuan dengan lipatan kulit mirip tulang daun dan tonjolan runcing di atas mata; saat terancam, ia mematung total agar dikira daun gugur. Menyusutnya hutan pegunungan lembap menggerus ruang hidupnya.",
        photo: PHOTO.frog,
        questions: [
            {
                question: "Dari pulau manakah katak bertanduk Jawa berasal?",
                options: ["Jawa", "Papua", "Sulawesi", "Kalimantan"],
                answer: 0,
            },
            {
                question: "Apa yang ditiru oleh bentuk dan warna tubuh katak bertanduk Jawa untuk berkamuflase?",
                options: ["Batu karang putih", "Tumpukan daun kering di lantai hutan", "Kulit pohon kelapa", "Bunga anggrek merah"],
                answer: 1,
            },
            {
                question: "Di bagian tubuh mana terdapat tonjolan runcing yang membuatnya dijuluki \"bertanduk\"?",
                options: ["Di ujung ekornya", "Di atas kedua matanya", "Di bagian perutnya", "Di telapak kakinya"],
                answer: 1,
            },
            {
                question: "Bagaimana reaksi katak bertanduk Jawa saat merasa terancam bahaya?",
                options: ["Melompat ke air dan menyelam dalam", "Mematung total agar dikira sehelai daun gugur", "Mengeluarkan suara melengking keras", "Membentangkan payung di lehernya"],
                answer: 1,
            },
            {
                question: "Apa yang menjadi ancaman utama bagi kelestarian katak bertanduk Jawa?",
                options: ["Berkurangnya area hutan pegunungan yang lembap", "Terjerat jaring nelayan pesisir", "Perburuan cangkang untuk koleksi", "Pencemaran air laut dalam"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-katak-pohon-bibir-putih",
        title: "Katak pohon bibir-putih",
        scientificName: "Litoria infrafrenata",
        group: "Amfibi",
        origin: "Papua dan Kepulauan Maluku",
        iucn: "Risiko Rendah / Least Concern",
        protection: "Belum masuk daftar dilindungi",
        paragraphs: [
            "Katak berwarna hijau terang dengan garis putih khas di sepanjang bibir bawahnya ini hidup di hutan hujan hingga area pepohonan lembap di Papua dan Maluku. Pada malam hari, ia aktif memanjat ranting untuk memangsa serangga dan menjaga keseimbangan ekosistem hutan.",
            "Perubahan habitat alami serta penangkapan untuk perdagangan satwa peliharaan membuat kelestariannya di alam tetap perlu dijaga.",
        ],
        funFact:
            "Spesies ini memegang rekor sebagai katak pohon terbesar di dunia, dengan ukuran tubuh betina dewasa yang bisa mencapai panjang 13–14 cm.",
        recap: "Katak berwarna hijau terang dengan garis putih khas di sepanjang bibir bawahnya ini berasal dari Papua dan Maluku, berstatus Risiko Rendah (belum masuk daftar dilindungi). Spesies ini merupakan katak pohon terbesar di dunia dengan betina dewasa mencapai panjang 13–14 cm, dan terancam oleh perubahan habitat serta penangkapan untuk peliharaan.",
        photo: PHOTO.frog,
        questions: [
            {
                question: "Di wilayah Indonesia bagian mana katak pohon bibir-putih hidup secara alami?",
                options: ["Papua dan Kepulauan Maluku", "Sumatra dan Jawa", "Kalimantan dan Bali", "Nusa Tenggara Barat"],
                answer: 0,
            },
            {
                question: "Rekor dunia apa yang dipegang oleh katak pohon bibir-putih?",
                options: ["Katak terkecil di dunia", "Katak pohon terbesar di dunia (hingga 13–14 cm)", "Katak tercepat berenang di laut", "Katak dengan umur terpanjang 200 tahun"],
                answer: 1,
            },
            {
                question: "Ciri khas apa yang terlihat jelas di bagian wajah katak ini?",
                options: ["Garis putih di sepanjang bibir bawahnya", "Tanduk panjang di hidungnya", "Kumis tebal berwarna hitam", "Paruh keras seperti burung"],
                answer: 0,
            },
            {
                question: "Kapan katak pohon bibir-putih aktif berburu serangga di ranting pohon?",
                options: ["Pada malam hari", "Hanya saat tengah hari terik", "Saat air laut surut", "Hanya di musim kemarau"],
                answer: 0,
            },
            {
                question: "Faktor apa yang mengancam populasi katak ini di alam liar?",
                options: ["Perubahan habitat hutan dan penangkapan untuk perdagangan peliharaan", "Tersangkut jaring pukat laut dalam", "Pendangkalan muara sungai besar", "Lampu mercusuar di pesisir"],
                answer: 0,
            },
        ],
    },

    // ─────────────────────────── 5. Invertebrata ───────────────────────────
    {
        slug: "fauna-ketam-kenari",
        title: "Ketam kenari",
        scientificName: "Birgus latro",
        group: "Invertebrata",
        origin: "Wilayah pesisir dan pulau-pulau kecil di Indonesia timur (Sulawesi, Maluku, Nusa Tenggara, dan Papua)",
        iucn: "Rentan / Vulnerable",
        protection: "Dilindungi",
        paragraphs: [
            "Ketam kenari adalah \"raksasa\" dari kelompok krustasea darat yang hidup di pulau-pulau kecil dan pesisir berhutan di Indonesia timur. Hewan bercapit super kuat ini aktif pada malam hari untuk memakan buah jatuh, bangkai, dan sisa organik sehingga berperan penting mendaur ulang nutrisi di lantai hutan pesisir.",
            "Uniknya, ketam kenari memulai hidup sebagai larva di laut sebelum akhirnya beradaptasi sepenuhnya menjadi penghuni darat saat dewasa dan bahkan bisa tenggelam jika terlalu lama terendam air. Perburuan untuk dikonsumsi serta rusaknya hutan pesisir membuat jumlah satwa luar biasa ini terus menyusut.",
        ],
        funFact:
            "Capitnya punya daya jepit yang sangat kuat, sanggup mengupas sabut dan memecah batok kelapa utuh.",
        recap: "Krustasea darat terbesar di dunia asal pesisir dan pulau kecil Indonesia timur (Sulawesi, Maluku, Nusa Tenggara, Papua) ini berstatus Rentan dan dilindungi. Larvanya hidup di laut sebelum beradaptasi penuh di darat saat dewasa—bahkan bisa tenggelam jika lama terendam air—dan capit kuatnya sanggup memecah batok kelapa. Perburuan konsumsi dan rusaknya pesisir mengancam populasinya.",
        photo: PHOTO.coast,
        questions: [
            {
                question: "Di kawasan mana ketam kenari ditemukan di Indonesia?",
                options: ["Pesisir dan pulau-pulau kecil Indonesia timur", "Pegunungan tinggi Jawa Tengah", "Sungai-sungai besar Sumatra", "Goa karst Kalimantan"],
                answer: 0,
            },
            {
                question: "Apa yang terjadi jika ketam kenari dewasa berada terlalu lama di dalam air?",
                options: ["Tubuhnya berubah menjadi putih", "Bisa tenggelam karena sudah beradaptasi bernapas di darat", "Capitnya rontok seketika", "Bertelur di dalam karang"],
                answer: 1,
            },
            {
                question: "Di mana ketam kenari menghabiskan fase awal hidupnya saat masih berupa larva?",
                options: ["Di laut", "Di puncak pohon kelapa", "Di dalam goa kering", "Di rawa gambut pegunungan"],
                answer: 0,
            },
            {
                question: "Apa bukti kekuatan capit ketam kenari dewasa?",
                options: ["Mampu mengupas sabut dan memecah batok kelapa utuh", "Mampu memotong baja kapal", "Mampu menggali terowongan batu granit", "Mampu menangkap burung yang sedang terbang"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan ketam kenari menurut kategori IUCN?",
                options: ["Risiko Rendah", "Rentan", "Kurang Data", "Belum Dievaluasi"],
                answer: 1,
            },
        ],
    },
    {
        slug: "fauna-belangkas-padi",
        title: "Belangkas padi",
        scientificName: "Carcinoscorpius rotundicauda",
        group: "Invertebrata",
        origin: "Pesisir dan muara mangrove di Sumatra, Jawa, Kalimantan, hingga Papua",
        iucn: "Kurang Data / Data Deficient",
        protection: "Dilindungi",
        paragraphs: [
            "Memiliki bentuk tubuh seperti kubah lebar dengan ekor panjang meruncing, belangkas padi sering dijuluki sebagai \"fosil hidup\" karena garis keturunannya sudah ada sejak jutaan tahun lalu. Satwa ini hidup di dasar perairan muara, pesisir berlumpur, dan kawasan mangrove sambil membantu menjaga keseimbangan ekosistem dasar perairan.",
            "Keberlangsungan hidup belangkas bergantung erat pada kelestarian hutan mangrove yang menjadi tempat berlindung dan berkembang biaknya. Kerusakan pesisir, pencemaran muara sungai, serta penangkapan berlebih menjadi ancaman nyata yang membuat hewan purba ini perlu dilindungi.",
        ],
        funFact:
            "Darah belangkas berwarna biru cerah (bukan merah) karena mengandung tembaga, bukan zat besi seperti darah manusia.",
        recap: "Satwa purba berbentuk kubah berekor runcing dari pesisir dan mangrove Sumatra, Jawa, Kalimantan, hingga Papua ini berstatus Kurang Data di IUCN namun dilindungi di Indonesia. Dijuluki \"fosil hidup\", darah belangkas berwarna biru cerah karena mengandung tembaga, dan kelestariannya sangat bergantung pada keutuhan hutan mangrove.",
        photo: PHOTO.coast,
        questions: [
            {
                question: "Mengapa darah belangkas padi berwarna biru cerah dan bukan merah?",
                options: ["Karena mengandung tembaga, bukan zat besi", "Karena memakan bunga berwarna biru", "Karena hidup di laut dalam yang dingin", "Karena tercampur air laut asin"],
                answer: 0,
            },
            {
                question: "Ekosistem pesisir apa yang menjadi tempat berlindung dan berkembang biak belangkas padi?",
                options: ["Hutan mangrove dan muara berlumpur", "Tebing karang curam", "Padang lamun laut dalam", "Pantai berbatu vulkanik"],
                answer: 0,
            },
            {
                question: "Bagaimana bentuk tubuh khas belangkas padi?",
                options: ["Berbentuk kubah lebar dengan ekor panjang meruncing", "Panjang ramping seperti belut", "Pipih bulat seperti koin perak", "Bercangkang spiral seperti rumah siput"],
                answer: 0,
            },
            {
                question: "Bagaimana status hukum belangkas padi di Indonesia?",
                options: ["Dilindungi", "Bebas ditangkap massal", "Hanya dilindungi di Pulau Bali", "Tidak memiliki status hukum"],
                answer: 0,
            },
            {
                question: "Apa ancaman terbesar bagi kelangsungan hidup belangkas padi?",
                options: ["Rusaknya hutan mangrove, pencemaran muara, dan penangkapan berlebih", "Penebangan hutan pinus pegunungan", "Perburuan bulu untuk hiasan", "Perubahan suhu di puncak gunung"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-kima-raksasa",
        title: "Kima raksasa",
        scientificName: "Tridacna gigas",
        group: "Invertebrata",
        origin: "Perairan terumbu karang Indonesia (terutama Sulawesi, Maluku, Nusa Tenggara, dan Papua)",
        iucn: "Kritis / Critically Endangered",
        protection: "Dilindungi",
        paragraphs: [
            "Kima raksasa adalah jenis kerang terbesar di dunia yang hidup menempel di terumbu karang perairan Indonesia. Selain ukurannya yang bisa mencapai lebih dari satu meter, kima punya peran penting sebagai \"penyaring air alami\" yang menjaga kejernihan laut dan kesehatan ekosistem terumbu karang di sekitarnya.",
            "Sayangnya, dagingnya kerap diburu untuk dikonsumsi dan cangkangnya yang besar sering dijadikan hiasan atau suvenir. Karena pertumbuhannya sangat lambat, pengambilan kima dari alam liar membuat populasinya sulit pulih kembali.",
        ],
        funFact:
            "Kima raksasa bisa hidup hingga lebih dari 100 tahun dan \"berkebun\" alga mikroskopis di dalam jaringan tubuhnya sendiri untuk mendapatkan makanan dari sinar matahari.",
        recap: "Kerang terbesar di dunia (bisa lebih dari 1 meter) penghuni terumbu karang Sulawesi, Maluku, Nusa Tenggara, dan Papua ini berstatus Kritis dan dilindungi. Berperan sebagai penyaring air alami, kima bisa hidup lebih dari 100 tahun dan \"berkebun\" alga mikroskopis di tubuhnya untuk memperoleh makanan dari sinar matahari. Perburuan daging dan cangkangnya menjadi ancaman utama.",
        photo: PHOTO.reef,
        questions: [
            {
                question: "Berapa ukuran maksimal yang dapat dicapai oleh kima raksasa?",
                options: ["Hanya 5 cm", "Sekitar 15 cm", "Lebih dari 1 meter", "10 meter"],
                answer: 2,
            },
            {
                question: "Bagaimana cara kima raksasa mendapatkan sebagian besar makanannya?",
                options: ["Berburu ikan kecil dengan capit", "\"Berkebun\" alga mikroskopis di jaringan tubuhnya memakai sinar matahari", "Memakan daun mangrove yang jatuh", "Menyerap lumpur dasar sungai"],
                answer: 1,
            },
            {
                question: "Berapa lama usia hidup kima raksasa di alam liar?",
                options: ["Hanya 1 tahun", "Sekitar 5 tahun", "Bisa lebih dari 100 tahun", "Maksimal 10 tahun"],
                answer: 2,
            },
            {
                question: "Apa peran ekologis penting kima raksasa bagi ekosistem terumbu karang?",
                options: ["Penyaring air alami yang menjaga kejernihan laut", "Predator puncak pemakan hiu", "Penghasil pasir pantai", "Penyerbuk tanaman pesisir"],
                answer: 0,
            },
            {
                question: "Apa status kelangkaan kima raksasa menurut kategori IUCN?",
                options: ["Risiko Rendah", "Rentan", "Kritis", "Kurang Data"],
                answer: 2,
            },
        ],
    },
    {
        slug: "fauna-kupu-kupu-sayap-burung-surga",
        title: "Kupu-kupu sayap burung surga",
        scientificName: "Ornithoptera paradisea",
        group: "Invertebrata",
        origin: "Papua",
        iucn: "Risiko Rendah / Least Concern (CITES Appendix II)",
        protection: "Dilindungi",
        paragraphs: [
            "Sesuai namanya, kupu-kupu endemik hutan Papua ini punya keindahan luar biasa dengan perpaduan warna hitam beludru, hijau zamrud, dan emas berkilau, serta ekor tipis yang menjuntai di sayap belakang pejantannya. Di alam, mereka berperan penting membantu penyerbukan bunga-bunga hutan tropis.",
            "Pesonanya yang mencolok membuat kupu-kupu ini jadi incaran kolektor serangga ilegal dengan harga tinggi. Hilangnya tutupan hutan dan tumbuhan inang tempat ulatnya makan juga semakin mengancam kelestariannya.",
        ],
        funFact:
            "Rentang sayap kupu-kupu ini bisa mencapai sekitar 14–19 cm—ukurannya hampir sebesar burung kecil, makanya dijuluki \"sayap burung\".",
        recap: "Kupu-kupu endemik hutan Papua ini berstatus Risiko Rendah di IUCN (CITES Appendix II) dan dilindungi di Indonesia. Rentang sayapnya mencapai 14–19 cm hampir sebesar burung kecil dengan warna hitam, hijau zamrud, emas, serta ekor tipis pada pejantan. Peran utamanya adalah menyerbuki bunga hutan, sementara ancamannya adalah kolektor ilegal dan hilangnya tumbuhan inang.",
        photo: PHOTO.insect,
        questions: [
            {
                question: "Dari pulau manakah kupu-kupu sayap burung surga berasal?",
                options: ["Papua", "Sumatra", "Jawa", "Bali"],
                answer: 0,
            },
            {
                question: "Mengapa kupu-kupu ini dijuluki \"sayap burung\"?",
                options: ["Karena memiliki bulu seperti burung", "Rentang sayapnya mencapai 14–19 cm, hampir sebesar burung kecil", "Bersarang di lubang pohon tinggi", "Bisa berkicau di pagi hari"],
                answer: 1,
            },
            {
                question: "Apa peran penting kupu-kupu sayap burung surga bagi hutan tropis?",
                options: ["Membantu penyerbukan bunga-bunga hutan", "Memakan hama tikus", "Menyaring air sungai", "Menggemburkan tanah rawa"],
                answer: 0,
            },
            {
                question: "Ciri khas apa yang dimiliki kupu-kupu jantan spesies ini?",
                options: ["Ekor tipis menjuntai di sayap belakang dengan warna hitam-hijau-emas", "Sayap transparan tanpa warna", "Tidak memiliki antena", "Tubuh berwarna putih polos"],
                answer: 0,
            },
            {
                question: "Apa ancaman utama yang mengancam populasi kupu-kupu endemik ini?",
                options: ["Perburuan oleh kolektor ilegal dan hilangnya tumbuhan inang ulat", "Terjerat jaring nelayan", "Pencemaran minyak laut dalam", "Lampu mercusuar di pantai"],
                answer: 0,
            },
        ],
    },
    {
        slug: "fauna-nautilus-berongga",
        title: "Nautilus berongga",
        scientificName: "Nautilus pompilius",
        group: "Invertebrata",
        origin: "Perairan laut dalam Indonesia timur (Maluku, Sulawesi, Nusa Tenggara, dan Papua)",
        iucn: "Belum Dievaluasi / Not Evaluated (CITES Appendix II)",
        protection: "Dilindungi",
        paragraphs: [
            "Nautilus berongga adalah hewan laut purba berkerabat dengan cumi-cumi yang tubuh lunaknya terlindungi oleh cangkang spiral cantik berwarna putih dengan garis cokelat kemerahan. Menghuni lereng terumbu karang laut dalam, ia bergerak dengan menyemprotkan air dari tubuhnya dan memakan udang kecil serta bangkai hewan laut.",
            "Cangkangnya yang indah dan simetris sering menjadi incaran pemburu untuk dijadikan koleksi atau kerajinan mewah. Karena pertumbuhannya lambat dan hanya menghasilkan sedikit telur, perburuan cangkang nautilus sangat mengancam populasinya di alam.",
        ],
        funFact:
            "Di dalam cangkangnya terdapat puluhan ruang kosong yang bisa diisi air atau gas secara bergantian—persis seperti cara kerja kapal selam saat mengatur kedalaman.",
        recap: "Kerabat cumi-cumi purba dari perairan laut dalam Indonesia timur (Maluku, Sulawesi, Nusa Tenggara, Papua) ini berstatus Belum Dievaluasi di IUCN (CITES Appendix II) dan dilindungi di Indonesia. Di dalam cangkang spiralnya terdapat puluhan ruang kosong yang diisi air atau gas secara bergantian layaknya kapal selam untuk mengatur kedalaman. Perburuan cangkangnya untuk koleksi mewah menjadi ancaman utama.",
        photo: PHOTO.reef,
        questions: [
            {
                question: "Dengan kelompok hewan apakah nautilus berongga berkerabat dekat?",
                options: ["Cumi-cumi dan gurita", "Kura-kura dan penyu", "Katak dan kodok", "Burung pantai"],
                answer: 0,
            },
            {
                question: "Bagaimana cara nautilus mengatur kedalaman saat berenang di laut dalam?",
                options: ["Mengisi air atau gas ke puluhan ruang kosong di cangkangnya seperti kapal selam", "Mengibaskan sirip berdagingnya", "Menggembungkan perutnya dengan pasir", "Menempel pada tubuh paus"],
                answer: 0,
            },
            {
                question: "Di perairan mana nautilus berongga hidup di Indonesia?",
                options: ["Perairan laut dalam Indonesia timur (Maluku, Sulawesi, Nusa Tenggara, Papua)", "Sungai berarus deras di Kalimantan", "Danau pegunungan di Jawa", "Rawa gambut di Sumatra"],
                answer: 0,
            },
            {
                question: "Bagaimana cara nautilus berongga bergerak di dalam air?",
                options: ["Menyemprotkan air dari tubuhnya", "Berjalan dengan empat kaki di dasar laut", "Melayang dengan selaput jari", "Mengayuh dengan capit besar"],
                answer: 0,
            },
            {
                question: "Mengapa populasi nautilus berongga sangat rentan punah jika terus diburu?",
                options: ["Pertumbuhannya lambat, telur sedikit, dan cangkangnya diburu untuk kerajinan", "Hanya hidup selama 3 hari", "Tidak bisa hidup di air asin", "Cangkangnya larut saat terkena cahaya bulan"],
                answer: 0,
            },
        ],
    },
];

/** Article body: facts, story paragraphs, fun fact and recap, separated by blank lines. */
export function faunaJournalContent(entry: FaunaJournal) {
    return [
        `Nama ilmiah: ${entry.scientificName}. Kelompok: ${entry.group}. Daerah asal: ${entry.origin}. Kategori kelangkaan (IUCN): ${entry.iucn}. Status di Indonesia: ${entry.protection}.`,
        ...entry.paragraphs,
        `Fakta unik: ${entry.funFact}`,
        `Materi pengingat: ${entry.recap}`,
    ].join("\n\n");
}

/** First sentence of the story, used as the article excerpt. */
export function faunaJournalExcerpt(entry: FaunaJournal) {
    const first = entry.paragraphs[0];
    const end = first.search(/[.!?](\s|$)/);
    return end === -1 ? first : first.slice(0, end + 1);
}
