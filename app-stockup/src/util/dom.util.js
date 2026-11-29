/**
 * Converte um objeto em atributos `data-*` válidos para HTML.
 *
 * Chaves em camelCase viram nomes em kebab-case:
 *   { navId: 'products' } -> data-nav-id="products"
 *
 * Isso é necessário porque `dataset.navId` lê `data-nav-id`, não `data-navId`.
 */
export function toDataAttributes(data = {}) {
    return Object.entries(data)
        .map(([key, value]) => {
            const name = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
            return `data-${name}="${value}"`;
        })
        .join(' ');
}
