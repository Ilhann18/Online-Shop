import { useEffect, useState } from "react"
import { collection, getDocs, query, where, orderBy, limit } from "firebase/firestore"
import { db } from "../../Firebase"

export default function Hero() {

    const [deals, setDeals] = useState([])

    useEffect(() => {
        async function loadDeals() {
            const q = query(
                collection(db, "products"),
                where("discount", ">", 50),
                orderBy("discount", "desc"),
                limit(4)
            )
            const snapshot = await getDocs(q)
            setDeals(snapshot.docs.map(doc => (
                { 
                    id: doc.id, 
                    ...doc.data() 
                }
            )))
        }
        loadDeals()
    }, [])

    const [left, top, right, bottom] = deals

    return (
        <section className="hero">
            {left && <img className="hero--tall" src={left.imageUrl} alt={left.name} />}
            <div className="hero--center">
                {top && <img className="hero--small" src={top.imageUrl} alt={top.name} />}
                <div className="hero--text">
                    <h1>ULTIMATE</h1>
                    <h2>SALE</h2>
                    <p>NEW COLLECTION</p>
                    <button className="hero--text-button">SHOP NOW</button>
                </div>
                {bottom && <img className="hero--small" src={bottom.imageUrl} alt={bottom.name} />}
            </div>
            {right && <img className="hero--tall" src={right.imageUrl} alt={right.name} />}
        </section>
    )
}