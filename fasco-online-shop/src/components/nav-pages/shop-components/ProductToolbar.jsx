const OPTIONS = [
    { value: "best-selling", label: "Best selling" },
    { value: "newest", label: "Newest" },
    { value: "price-low", label: "Price, low to high" },
    { value: "price-high", label: "Price, high to low" },
]

export default function ProductToolbar({ sort, onSortChange }) {
    return (
        <div className="productToolbar">
            <select
                className="productToolbar--sort"
                value={sort}
                onChange={e => onSortChange(e.target.value)}
                aria-label="Sort products"
            >
                {OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}