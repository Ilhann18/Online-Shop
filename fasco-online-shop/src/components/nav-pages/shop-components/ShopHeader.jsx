import { Link } from "react-router-dom";

export default function ShopHeader({ title }) {
    return (
        <header className="shopHeader">
            <h1 className="shopHeader--title">{title}</h1>
            <nav className="shopHeader--breadcrumb" aria-label="Breadcrumb">
                <Link to="/shop">Home</Link> 
                <span>›</span>
                <span>{title}</span>
            </nav>
        </header>
    )
}