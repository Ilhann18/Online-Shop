import { useState, useEffect } from "react"
import { collection, getDocs, orderBy, query } from "firebase/firestore"
import { db } from "../../Firebase"

function getPosition(index, current) {
    const offset = index - current
    if (offset === 0) return "active"
    if (offset === -1) return "prev"
    if (offset === 1) return "next"
    return offset < 0 ? "far-prev" : "far-next"
}

export default function Testimonials() {
    const [items, setItems] = useState([])
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        async function loadItems() {
            const q = query(collection(db, "testimonials"), orderBy("order"))
            const snapshot = await getDocs(q)
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            setItems(data)
            setCurrent(data.length > 1 ? 1 : 0)
        }
        loadItems()
    }, [])

    function prev() {
        setCurrent(c => Math.max(0, c - 1))
    }

    function next() {
        setCurrent(c => Math.min(items.length - 1, c + 1))
    }

    function handleCardClick(index) {
        if (Math.abs(index - current) === 1) setCurrent(index) 
    }

    return (
        <section className="testimonials">
            <h2 className="testimonials--title">
                This Is What Our Customers Say
            </h2>
            <p className="testimonials--text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Scelerisque duis
            </p>
            <div className="testimonials--stage">
                {items.map((item, i) => (
                    <article
                        key={item.id}
                        className={`testimonial testimonial--${getPosition(i, current)}`}
                        onClick={() => handleCardClick(i)}
                    >
                        <img className="testimonial--photo" src={item.imageUrl} alt={item.name} />
                        <div className="testimonial--body">
                            <p className="testimonial--quote">“{item.text}”</p>
                            <span
                                className="stars"
                                style={{ "--rating": item.rating }}
                                aria-label={`rating ${item.rating} out of 5`}
                            >
                                ★★★★★
                            </span>
                            <hr className="testimonial--line" />
                            <h3 className="testimonial--name">{item.name}</h3>
                            <p className="testimonial--role">{item.role}</p>
                        </div>
                    </article>
                ))}
            </div>
            <div className="testimonials--arrows">
                <button
                    className="slider--arrow"
                    onClick={prev}
                    disabled={current === 0}
                    aria-label="Previous"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <button
                    className="slider--arrow"
                    onClick={next}
                    disabled={current >= items.length - 1}
                    aria-label="Next"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                </button>
            </div>
        </section> 
    )
}