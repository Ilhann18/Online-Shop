import { Fragment, useState, useEffect } from "react"
import { doc, getDoc } from "firebase/firestore"
import { db } from "../../Firebase"
import FeaturePerks from "./FeaturePerks"

const HOTSPOTS = [
    { id: "flat-cap", label: "Flat Cap", side: "right", dot: { x: 44, y: 5 }, box: { x: 82, y: 10 } },
    { id: "suspender", label: "Suspender", side: "left", dot: { x: 37, y: 28 }, box: { x: 12, y: 26 } },
    { id: "shirt", label: "Shirt", side: "right", dot: { x: 40, y: 40 }, box: { x: 80, y: 42 } },
    { id: "trousers", label: "Trousers", side: "left", dot: { x: 47, y: 60 }, box: { x: 82, y: 60 } },
    { id: "shoes", label: "Shoes", side: "right", dot: { x: 41, y: 84 }, box: { x: 14, y: 92 } },
]

const FEATURES = [
    { icon: "/images/feature-icon/high-quality.svg", title: "High Quality", text: "crafted from top materials" },
    { icon: "/images/feature-icon/warranty-protection.svg", title: "Warranty Protection", text: "Over 2 years" },
    { icon: "/images/feature-icon/free-shipping.svg", title: "Free Shipping", text: "Order over 150$" },
    { icon: "/images/feature-icon/support.svg", title: "24 / 7 Support", text: "Dedicated support" },
]

const ASPECT = 570 / 722

export default function FeaturedProduct() {
    const [item, setItem] = useState(null)
    const [selectedSize, setSelectedSize] = useState("")
      
    useEffect(() => {
        async function loadItem() {
            const snapshot = await getDoc(doc(db, "featured", "peaky-blinders"))
            if (snapshot.exists()) {
                const data = snapshot.data()
                setItem(data)
                setSelectedSize(data.sizes.includes("M") ? "M" : data.sizes[0])
            }
        }
        loadItem()
    }, [])
    
    function handleHotspotClick(hotspot) {
        console.log("Part was clicked", hotspot.id)
    }
    
    function handleBuyClick() {
        console.log("Buy now:", item.title, selectedSize)
    }

    function getLinePoints(h) {
        const shift = (h.box.y - h.dot.y) * ASPECT
        const elbowX = h.side === "right" ? h.box.x - shift : h.box.x + shift
        return `${h.dot.x},${h.dot.y} ${elbowX},${h.dot.y} ${h.box.x},${h.box.y}`
    }
    
    if(!item) return null
    
    const [whole, cents] = item.price.toFixed(2).split(".")

    return (
        <>
            <section className="featured">
                <svg className="featured--bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <polygon points="55,0 100,0 100,100 45,100" />
                    <line x1="55" y1="0" x2="45" y2="100" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="featured--visual">
                    <div className="featured--figure">
                        <img src={item.imageUrl} alt={item.title} />
                        <svg 
                            className="featured--lines"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            >
                            {HOTSPOTS.map(h => (
                                <polyline 
                                key={h.id}
                                points={getLinePoints(h)}
                                fill="none"
                                vectorEffect="non-scaling-stroke"
                                />
                            ))}
                        </svg>
                        {HOTSPOTS.map(h => (
                            <Fragment key={h.id}>
                                <button 
                                    type="button"
                                    className="featured--dot"
                                    style={{left: `${h.dot.x}%`, top: `${h.dot.y}%`}}
                                    onClick={() => handleHotspotClick(h)}
                                    aria-label={h.label}
                                    />
                                <button
                                    type="button"
                                    className={`featured--tag featured--tag--${h.side}`}
                                    style={{left: `${h.box.x}%`, top: `${h.box.y}%`}}
                                    onClick={() => handleHotspotClick(h)}
                                >
                                    {h.label}
                                </button>
                            </Fragment>
                        ))}
                    </div>
                </div>
                <div className="featured--info">
                    <p className="featured--label">{item.label}</p>
                    <h2 className="featured--title">{item.title}</h2>
                    <p className="featured--desc-title">DESCRIPTION</p>
                    <p className="featured--desc">{item.description}</p>
                    <div className="featured--sizes">
                        <span>Size: </span>
                        {item.sizes.map(size => (
                            <button 
                            key={size}
                            className={`featured--size ${size === selectedSize ? "active" : ""}`}
                            onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button> 
                        ))}
                    </div>
                    <p className="featured--price">
                        ${whole}<span>.{cents}</span>
                    </p>
                    <button
                        className="featured--button"
                        onClick={handleBuyClick}
                        >
                        Buy Now
                    </button>
                </div>
            </section>
            <section className="featured--perks">
                {FEATURES.map(feature => (
                    <FeaturePerks 
                    key={feature.title}
                    icon={feature.icon}
                    title={feature.title}
                    text={feature.text}
                    />
                ))}
            </section>
        </>
    )
}