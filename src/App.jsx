import { useEffect } from "react";
import LocomotiveScroll from "locomotive-scroll";

import Cards from "./components/Card/Cards";
import Marquees from "./components/Marquee/Marquees";
import Navbar from "./components/Navbar";
import Products from "./components/product/Products";
import Stripes from "./components/Stripe/Stripes";
import Work from "./components/Work";
import Footer from "./components/Footer";

const App = () => {
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: document.querySelector("[data-scroll-container]"),
      smooth: true,
      lerp: 0.08
    });
    return () => scroll.destroy();
  }, []);

  return (
    <div
      data-scroll-container
      className="w-screen min-h-screen bg-[#161618] text-white"
    >
      <Navbar />
      <Work />
      <Stripes />
      <Products />
      <Marquees />
      <Cards />
      <Footer />
    </div>
  );
};

export default App;