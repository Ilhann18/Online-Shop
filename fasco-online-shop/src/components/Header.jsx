import { Link, useMatch, useResolvedPath } from "react-router-dom"

export default function Header() {
    return (
        <nav className="nav">
            <Link to="/" className="site-title">
                Fasco 
            </Link>
            <ul>
                <CustomLink to="/newArrivals">New Arrivals</CustomLink>
                <CustomLink to="/shop">Shop</CustomLink>
                <CustomLink to="/signIn">Sign In</CustomLink>
                <CustomLink to="/signUp">Sign Up</CustomLink>
            </ul>
        </nav>
    )

    function CustomLink({ to, children, props }) {
        const resolvedPath = useResolvedPath(to)
        const isActive = useMatch({ path: resolvedPath.pathname, end: true })

        return (
            <li className={isActive ? "active" : ""}>
                <Link to={to} {...props}>
                    {children}
                </Link>
            </li>
        )
    }
}
