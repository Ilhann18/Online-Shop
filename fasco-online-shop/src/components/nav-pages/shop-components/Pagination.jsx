export default function Pagination({ page, totalPages, onChange }) {
    if (totalPages <= 1) return null

    const start = Math.max(1, Math.min(page - 2, totalPages - 4))
    const end = Math.min(totalPages, start + 4)
    const pages = []
    for (let n = start; n <= end; n++) pages.push(n)

    return (
        <nav className="pagination" aria-label="Pagination">
            {pages.map(n => (
                <button
                    key={n}
                    className={`pagination--page ${n === page ? "active" : ""}`}
                    onClick={() => onChange(n)}
                >
                    {n}
                </button>
            ))}
            {page < totalPages && (
                <button
                    className="pagination--page"
                    onClick={() => onChange(page + 1)}
                    aria-label="Next page"
                >
                    »
                </button>
            )}
        </nav>
    )
}