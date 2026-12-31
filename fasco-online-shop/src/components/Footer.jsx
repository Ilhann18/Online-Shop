const LINKS = ["Support Center", "Invoicing", "Contract", "Careers", "Blog", "FAQ's"]

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" })
}

function handleLinkClick(label) {
    console.log("Footer link:", label)
}

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer--top">
                <button
                    type="button"
                    className="footer--logo"
                    onClick={scrollToTop}
                    aria-label="Back to top"
                >
                    FASCO
                </button>
                <nav className="footer--links" aria-label="Footer">
                    {LINKS.map(label => (
                        <button
                            key={label}
                            type="button"
                            className="footer--link"
                            onClick={() => handleLinkClick(label)}
                        >
                            {label}
                        </button>
                    ))}
                </nav>
            </div>
            <p className="footer--copy">
                Copyright © {new Date().getFullYear()} Fasco. All Rights Reserved.
            </p>
        </footer>
    )
}