import Hero from "./components/home-components/Hero"
import Brands from "./components/home-components/Brands"
import DealsOfTheMonth from "./components/home-components/DealsOfTheMonth"
import NewArrivals from "./components/home-components/NewArrivals"
import FeaturedProduct from "./components/home-components/FeaturedProduct"

export default function Home() {
    return (
        <>
            <Hero />
            <Brands />
            <DealsOfTheMonth />
            <NewArrivals />
            <FeaturedProduct />
        </>
    )
}