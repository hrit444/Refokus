import Cards from "./components/Card/Cards"
import Marquees from "./components/Marquee/Marquees"
import Navbar from "./components/Navbar"
import Products from "./components/product/Products"
import Stripes from "./components/Stripe/Stripes"
import Work from "./components/Work"
import Footer from "./components/Footer"
import LocomotiveScroll from 'locomotive-scroll';


const App = () => {

  const scroll = new LocomotiveScroll();
  
  return (
    <div className="w-screen min-h-screen bg-[#161618] text-white relative">
      <Navbar/>
      <Work/>
      <Stripes/>
      <Products/>
      <Marquees/>
      <Cards/>
      <Footer/>
    </div>
  )
}

export default App
