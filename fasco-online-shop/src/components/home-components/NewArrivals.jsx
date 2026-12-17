import { useEffect, useState } from "react"
import { collection, getDocs, query, orderBy } from "firebase/firestore"
import { db } from "../../Firebase.js"

const TABS = [
    { key: "mens-fashion", label: "Men's Fashion" },
    { key: "womens-fashion", label: "Women's Fashion" },
    { key: "women-accessories", label: "Women's Accessories" },
    { key: "men-accessories", label: "Men's Accessories" },
    { key: "discount", label: "Discount Deals" },
]

const PAGE_SIZE = 6

function formatCount(n) {
    return n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "") + "k" : n
}

function handleImageClick(product) {
    console.log("It was clicked", product.id)
}

export default function NewArrivals() {

    const [products, setProducts] = useState([])
    const [activeTab, setActiveTab] = useState("womens-fashion")
    const [count, setCount] = useState(PAGE_SIZE)

    const filtered = products.filter(p => 
        activeTab === "discount" ? p.discount > 0 : p.category === activeTab
    )
    const visible = filtered.slice(0, count)

    useEffect(() => {
        async function loadProducts() {
            const q = query(collection(db, "products"), orderBy("createdAt", "desc"))
            const snapshot = await getDocs(q)
            setProducts(snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })))
        }
        loadProducts()
    }, [])

    function selectTab(key) {
        setActiveTab(key)
        setCount(PAGE_SIZE)
    }

    return (
        <section className="newArrivals">
            <h2 className="newArrivals--title">
                New Arrivals
            </h2>
            <p className="newArrivals--text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Scelerisque duis ultrices sollicitudin aliquam sem.
                Scelerisque duis ultrices sollicitudin
            </p>
            <div className="newArrivals--tabs">
                {TABS.map(tab => (
                    <button
                        key={tab.key}
                        className={`newArrivals--tab ${tab.key === activeTab ? "active" : ""}`}
                        onClick={() => selectTab(tab.key)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="newArrivals--grid">
                {visible.map(product => (
                    <article className="productCard" key={product.id}>
                        <img 
                            className="productCard--image"
                            src={product.imageUrl}
                            alt={product.name}
                            onClick={() => handleImageClick(product)}
                        />
                        <div className="productCard--row">
                            <h3 className="productCard--name">{product.name}</h3>
                            <span
                                className="stars"
                                style={{"--rating": product.rating}}
                                aria-label={`Rating ${product.rating} out of 5`}
                                >
                                ★★★★★
                            </span>
                        </div>
                        <p className="productCard--brand">{product.brand}</p>
                        <p className="productCard--review">
                            ({formatCount(product.reviewCount)}) Customer Review
                        </p>
                        <div className="productCard--row">
                            <p className="productCard--price">
                                ${product.salePrice.toFixed(2)}
                                {product.discount > 0 && (
                                    <span className="productCard--old-price">
                                        ${product.price.toFixed(2)}
                                    </span>
                                )}
                            </p>
                            {product.stock <= 5 && (
                                <span className="productCard--stock">
                                    {product.stock === 0 ? "Sold Out" : "Almost Sold Out"}
                                </span>
                            )}
                        </div>
                    </article>
                ))}
            </div>
            {filtered.length > count && (
                <button 
                    className="newArrivals--more"
                    onClick={() => setCount(c => c + PAGE_SIZE)}
                >
                    View More
                </button>
            )}
        </section>
    )
}