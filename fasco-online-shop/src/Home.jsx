import Hero from "./components/home-components/Hero"
import Brands from "./components/home-components/Brands"
import DealsOfTheMonth from "./components/home-components/DealsOfTheMonth"
import NewArrivals from "./components/home-components/NewArrivals"
import FeaturedProduct from "./components/home-components/FeaturedProduct"
import InstagramSection from "./components/home-components/InstagramSection"

export default function Home() {
    return (
        <>
            <Hero />
            <Brands />
            <DealsOfTheMonth />
            <NewArrivals />
            <FeaturedProduct />
            <InstagramSection />
        </>
    )
}