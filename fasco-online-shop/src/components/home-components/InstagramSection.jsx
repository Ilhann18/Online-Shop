import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db }from "../../Firebase"

const COUNT = 7

function shuffle(array) {
    const copy = [...array]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 7))
        const temp = copy[i]
        copy[i] = copy[j]
        copy[j] = temp
    }
    return copy
}

export default function InstagramSection() {
    const [images, setImages] = useState([])

    useEffect(() => {
        let cancelled = false

        async function loadImages() {
            try {
                const snapshot = await getDocs(collection(db, "products"))
                const all = snapshot.docs
                    .map(doc => ({ id: doc.id, ...doc.data() }))
                    .filter(item => Boolean(item.imageUrl))

                if (!cancelled) {
                    setImages(shuffle(all).slice(0, COUNT))
                }
            } catch (err) {
                console.error("Greška pri učitavanju slika:", err)
            }
        }

        loadImages()

        return () => {
            cancelled = true
        }
    }, [])

    return (
        <section className="instagram">
            <h2 className="instagram--title">Follow Us On Instagram</h2>
            <p className="instagram--text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Scelerisque duis ultrices sollicitudin aliquam sem.
                Scelerisque duis ultrices sollicitudin
            </p>
            <div className="instagram--grid">
                {images.map(image => (
                    <img
                        key={image.id}
                        className="instagram--image"
                        src={image.imageUrl}
                        alt={image.name || image.id}
                    />
                ))}
            </div>
        </section>
    )
}