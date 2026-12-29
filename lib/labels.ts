const levels: Record<string, string> = {
    Beginner: "Principiante",
    Intermediate: "Intermedio",
    Advanced: "Avanzado",
};

const categories: Record<string, string> = {
    Programming: "Programación",
    Design: "Diseño",
    Engineering: "Ingeniería",
};

const statuses: Record<string, string> = {
    Draft: "Borrador",
    Published: "Publicado",
    Archived: "Archivado",
};

export const levelLabel = (level: string) => levels[level] ?? level;
export const categoryLabel = (category: string) => categories[category] ?? category;
export const statusLabel = (status: string) => statuses[status] ?? status;

/** Opciones para un Select: guarda el valor original y muestra su nombre en español. */
export const labelItems = (values: readonly string[], label: (value: string) => string) =>
    values.map((value) => ({ value, label: label(value) }));

export const plural = (count: number, one: string, many: string) =>
    `${count} ${count === 1 ? one : many}`;

export const priceLabel = (price: number) => (price === 0 ? "Gratis" : `$${price}`);
