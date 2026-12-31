import { useState } from "react"
import { doc, setDoc, serverTimestamp } from "firebase/firestore"
import { db } from "../../Firebase"

const MESSAGES = {
    success: "Thank you for subscribing!",
    exists: "This email is already subscribed.",
    error: "Something went wrong. Please try again",
}

export default function Newsletter() {
    const [email, setEmail] = useState("")
    const [status, setStatus] = useState("idle")

    async function handleSubmit(e) {
        e.preventDefault()
        const cleanEmail = email.trim().toLowerCase()

        if (cleanEmail.includes("/")) {
            setStatus("error")
            return
        }

        setStatus("loading")
        try {
            await setDoc(doc(db, "subscribers", cleanEmail), {
                email: cleanEmail,
                createdAt: serverTimestamp(),
            })
            setStatus("success")
            setEmail("")
        } catch (err) {
            console.err(err)
            setStatus(err.code === "permission-denied" ? "exists" : "error")
        }
    }

    function handleChange(e) {
        setEmail(e.target.value)
        if (status != "loading") setStatus("idle")
    }

    return (
        <section className="newsletter">
            <img 
                className="newsletter--model newsletter--model-left"
                src="/images/newsletter-left.png" 
                alt="Men standing" 
            />
            <div className="newsletter--content">
                <h2 className="newsletter--title">Subscribe To Our Newsletter</h2>
                <p className="newsletter--text">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Scelerisque duis ultrices sollicitudin aliquam sem.
                    Scelerisque duis ultrices sollicitudin
                </p>
                <form className="newsletter--form" onSubmit={handleSubmit}>
                    <input
                        className="newsletter--input"
                        type="email"
                        placeholder="michael@gmail.com"
                        aria-label="Email address"
                        value={email}
                        onChange={handleChange}
                        required
                    />
                    <button 
                        className="newsletter--button"
                        type="submit"
                        disabled={status === "loading"}
                    >
                        { status === "loading" ? "Sending..." : "Subscribe Now" }
                    </button>
                </form>

                {MESSAGES[status] && (
                    <p className={`newsletter--message newsletter--message${status}`}>
                        {MESSAGES[status]}
                    </p>
                )}
            </div>
            <img 
                className="newsletter--model newsletter--model-right"
                src="/images/newsletter-right.png" 
                alt="Women standing" 
            />
        </section>
    )
}