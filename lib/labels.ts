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

export const levelLabel = (level: string) => levels[level] ?? level;
export const categoryLabel = (category: string) => categories[category] ?? category;

export const plural = (count: number, one: string, many: string) =>
    `${count} ${count === 1 ? one : many}`;

export const priceLabel = (price: number) => (price === 0 ? "Gratis" : `$${price}`);
