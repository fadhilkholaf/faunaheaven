// Helpers for materi pages (Journal rows). Client-safe: no database access.

/** Display order and labels for the animal classes used by the materi. */
export const materiGroups: Record<string, { label: string; icon: string }> = {
    Aves: { label: "Aves (Burung)", icon: "🦅" },
    Reptil: { label: "Reptil", icon: "🦎" },
    Pisces: { label: "Pisces (Ikan)", icon: "🦈" },
    Amfibi: { label: "Amfibi", icon: "🐸" },
    Invertebrata: { label: "Invertebrata", icon: "🦋" },
};

export function materiGroup(group: string) {
    return materiGroups[group] ?? { label: group, icon: "🐾" };
}

export type MateriFacts = {
    scientificName: string;
    group: string;
    origin: string;
    iucn: string;
    protection: string;
};

export type MateriBlock =
    | { kind: "facts"; facts: MateriFacts }
    | { kind: "funFact" | "recap" | "text"; text: string };

const FACTS =
    /^Nama ilmiah: (.+?)\. Kelompok: (.+?)\. Daerah asal: (.+?)\. Kategori kelangkaan \(IUCN\): (.+?)\. Status di Indonesia: (.+?)\.$/;

/**
 * Splits materi content into blocks. Paragraphs are separated by blank lines;
 * the seeded facts line, "Fakta unik:" and "Materi pengingat:" paragraphs get
 * their own blocks, and anything else (e.g. admin-written text) stays plain.
 */
export function materiBlocks(content: string): MateriBlock[] {
    return content
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
        .map((paragraph): MateriBlock => {
            const facts = FACTS.exec(paragraph);
            if (facts)
                return {
                    kind: "facts",
                    facts: {
                        scientificName: facts[1],
                        group: facts[2],
                        origin: facts[3],
                        iucn: facts[4],
                        protection: facts[5],
                    },
                };
            if (paragraph.startsWith("Fakta unik:"))
                return { kind: "funFact", text: paragraph.slice(11).trim() };
            if (paragraph.startsWith("Materi pengingat:"))
                return { kind: "recap", text: paragraph.slice(17).trim() };
            return { kind: "text", text: paragraph };
        });
}
