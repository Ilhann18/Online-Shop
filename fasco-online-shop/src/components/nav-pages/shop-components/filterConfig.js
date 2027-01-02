export const EMPTY_FILTERS = {
    sizes: [],
    colors: [],
    price: null,
    brands: [],
    collection: "all",
    tags: [],
}

export const PRICE_RANGES = [
    { id: "0-50", label: "$0-$50", min: 0, max: 50 },
    { id: "50-100", label: "$50-$100", min: 50, max: 100 },
    { id: "100-150", label: "$100-$150", min: 100, max: 150 },
    { id: "150-200", label: "$150-$200", min: 150, max: 200 },
    { id: "200-300", label: "$200-$300", min: 200, max: 300 },
]

export const COLLECTIONS = [
    { id: "all", label: "All products" },
    { id: "best-sellers", label: "Best sellers" },
    { id: "new-arrivals", label: "New Arrivals" },
    { id: "accessories", label: "Accessories" },
]

const BEST_SELLER_MIN_REVIEWS = 3000
const NEW_ARRIVAL_DAYS = 30

function matchCollection(product, collection) {
    if (collection === "best-sellers") return product.reviewCount >=BEST_SELLER_MIN_REVIEWS
    if (collection === "new-arrivals") {
        return Date.now() - product.createdAt.toMillis() <= NEW_ARRIVAL_DAYS * 86400000
    }
    if (collection === "accessories") return product.category.endsWith("accessories")
    return true
}

export function applyFilters(product, f) {
    const range = PRICE_RANGES.find(r => r.id === f.price)
    return product.filter(p => {
        if (f.sizes.length && !(p.sizes || []).some(s => f.sizes.includes(s))) return false
        if (f.colors.length && !(p.colors || []).some(c => f.colors.includes(c))) return false
        if (range && !(p.salePrice >= range.min && p.salePrice < range.max)) return false
        if (f.brands.length && !f.brands.includes(p.brand)) return false
        if (f.tags.length && !(p.tags || []).some(t => f.tags.includes(t))) return false
        return matchesCollection(p, f.collection)
    })
}