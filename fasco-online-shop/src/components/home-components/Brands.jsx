import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../../Firebase"

export default function Brands() {
    const [brands, setBrands] = useState([])

    useEffect(() => {
        async function loadBrands() {
            const snapshot = await getDocs(collection(db, "brands"))
            setBrands(snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })))
        }
        loadBrands()
    }, [])

    return (
        <section className="brands">
            {brands.map(brand => (
                <img key={brand.id} src={brand.imageUrl} alt={brand.name} />
            ))}
        </section>
    )
}