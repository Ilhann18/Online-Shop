import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../../Firebase"
import ShopHeader from "./shop-components/ShopHeader"
import ProductToolbar from "./shop-components/ProductToolbar"
import ProductGrid from "./shop-components/ProductGrid"
import Pagination from "./shop-components/Pagination"

const PAGE_SIZE = 9
const CATEGORIES = ["womens-fashion", "mens-fashion", "women-accessories", "men-accessories"]
const SORTS = {
    "best-selling": (a, b) => (b.reviewCount || 0) - (a.reviewCount || 0),
    "newest": (a, b) => b.createdAt.toMillis() - a.createdAt.toMillis(),
    "price-low": (a, b) => a.salePrice - b.salePrice,
    "price-high": (a, b) => b.salePrice - a.salePrice,
}

export default function Shop() {
    const [products, setProducts] = useState([])
    const [sort, setSort] = useState("best-selling")
    const [page, setPage] = useState(1)

    useEffect(() => {
    async function loadProducts() {
        const snapshot = await getDocs(collection(db, "products"))
        const valid = []

        snapshot.docs.forEach(doc => {
            const p = { id: doc.id, ...doc.data() }
            if (!CATEGORIES.includes(p.category)) return

            const complete =
                typeof p.price === "number" &&
                typeof p.salePrice === "number" &&
                typeof p.createdAt?.toMillis === "function"

            if (!complete) {
                console.warn("Proizvod preskočen, nedostaju polja:", p.id)
                return
            }
            valid.push(p)
        })

            setProducts(valid)
        }
        loadProducts()
    }, [])

    const sorted = [...products].sort(SORTS[sort])
    const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
    const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    function handleSortChange(value) {
        setSort(value)
        setPage(1)
    }

    function handlePageChange(newPage) {
        setPage(newPage)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <>
            <ShopHeader title="Fashion" />
            <div className="shop--layout">
                <aside className="shop--sidebar">
                    <h2 className="shop--filtersTitle">Filters</h2>
                    {}
                </aside>
                <div className="shop--main">
                    <ProductToolbar sort={sort} onSortChange={handleSortChange}/>
                    <ProductGrid products={visible}/>
                    <Pagination page={page} totalPages={totalPages} onChange={handlePageChange}/>
                </div>
            </div>
        </>
    )
}