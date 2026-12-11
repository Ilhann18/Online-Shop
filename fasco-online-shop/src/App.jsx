import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import NewArrivals from "./components/nav-pages/NewArrivals"
import Shop from "./components/nav-pages/Shop"
import SignIn from "./components/nav-pages/SignIn"
import SignUp from "./components/nav-pages/SignUp"
import Home from "./Home"

export default function App() {
  return (
    <>
      <Header />
      <div className="nav--container">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/newArrivals" element={<NewArrivals />}/>
          <Route path="/shop" element={<Shop />}/>
          <Route path="/signIn" element={<SignIn />}/>
          <Route path="/signUp" element={<SignUp />}/>
        </Routes>
      </div>
    </>
  )
}