import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Products from "./components/nav-pages/Products"
import Shop from "./components/nav-pages/Shop"
import SignIn from "./components/nav-pages/SignIn"
import SignUp from "./components/nav-pages/SignUp"
import Home from "./Home"
import Footer from "./components/Footer"

export default function App() {
  return (
    <>
      <Header />
      <div className="nav--container">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/products" element={<Products />}/>
          <Route path="/shop" element={<Shop />}/>
          <Route path="/signIn" element={<SignIn />}/>
          <Route path="/signUp" element={<SignUp />}/>
        </Routes>
      </div>
      <Footer />
    </>
  )
}