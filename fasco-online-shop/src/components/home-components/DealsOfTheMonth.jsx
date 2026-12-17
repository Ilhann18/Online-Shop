import { useEffect, useState } from "react"
import { collection, query, getDocs, where } from "firebase/firestore"
import { db } from "../../Firebase"

const target = new Date("2026-12-31T23:59:59").getTime()

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1)
}

function getSeason(date = new Date()) {
    const month = date.getMonth()
    if (month >= 2 && month <= 4) return "spring"
    if (month >= 5 && month <= 7) return "summer"
    if (month >= 8 && month <= 10) return "autumn"
    return "winter"
}

const currentSeason = `${capitalize(getSeason())} Sale`

function getTimeLeft() {
    const diff = Math.max(0, target - Date.now())
    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    }
}

export default function DealsOfTheMonth() {
    const [timeLeft, setTimeLeft] = useState(getTimeLeft())
    const [slides, setSlides] = useState([])
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
        return () => clearInterval(id)
    }, [])

    useEffect(() => {
        async function loadSlides() {
            const q = query(
                collection(db, "slides"),
                where("season", "==", currentSeason)
            )
            const snapshot = await getDocs(q)
            const items = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            items.sort((a, b) => a.order - b.order)
            setSlides(items)
        }
        loadSlides()
    }, [])

    function handleSlideClick(slide) {
        console.log("It was clicked", slide.id)
    }

    function prev() {
        setCurrent(c => Math.max(0, c - 1))
    }

    function next() {
        setCurrent(c => Math.min(slides.length - 1, c + 1))
    }

    const units = [
        { label: "Days", value: timeLeft.days },
        { label: "Hours", value: timeLeft.hours },
        { label: "Minutes", value: timeLeft.minutes },
        { label: "Seconds", value: timeLeft.seconds },
    ]

    return (
        <div className="dealsOfTheMonth">
            <section className="dealsOfTheMonth--info">
                <h1 className="dealsOfTheMonth--title">
                    Deals Of The Month
                </h1>
                <p className="dealsOfTheMonth--text">
                    Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit. Scelerisque duis ultrices
                    sollicitudin aliquam sem. Scelerisque duis
                    ultrices sollicitudin
                </p>
                <button className="dealsOfTheMonth--button">
                    Buy Now
                </button>
                <h2 className="dealsOfTheMonth--second-title">
                    Hurry, Before It's Too Late!
                </h2>

                <div className="countdown">
                    {units.map(unit => (
                        <div className="countdown--unit" key={unit.label}>
                            <span className="countdown--box">
                                {String(unit.value).padStart(2, "0")}
                            </span>
                            <span className="countdown--label">{unit.label}</span>
                        </div>
                    ))}
                </div>

                <div className="slider--arrows">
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
                        disabled={current >= slides.length - 1}
                        aria-label="Next"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </div>
            </section>

            <section className="slider">
                <div className="slider--track" style={{ "--i": current }}>
                    {slides.map((slide, i) => (
                        <div
                            key={slide.id}
                            className={`slider--slide ${i === current ? "active" : ""}`}
                            onClick={() => handleSlideClick(slide)}
                        >
                            <img src={slide.imageUrl} alt={slide.season} />
                            <div className="slider--label">
                                <div className="slider--label-top">
                                    <span>{String(i + 1).padStart(2, "0")}</span>
                                    <span className="slider--label-line"></span>
                                    <span>{slide.season}</span>
                                </div>
                                <p className="slider--label-discount">{slide.discount}% OFF</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="slider--dots">
                    {slides.map((slide, i) => (
                        <button
                            key={slide.id}
                            className={`slider--dot ${i === current ? "active" : ""}`}
                            onClick={() => setCurrent(i)}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
            </section>
        </div>
    )
}