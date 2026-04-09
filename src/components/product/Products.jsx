import { useState } from "react";
import Product from "./Product";
import { motion } from "motion/react";

const Products = () => {

  let productData = [
    {
      name: "Arqitel",
      bg: "hover:bg-[#0C016D]",
      vid: "https://cdn.dribbble.com/userupload/13541293/file/original-1baad81cec474e2345a480832925a2cc.mp4",
      description:
        "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.",
      live: true,
    },
    {
      name: "Cula",
      bg: "hover:bg-[#6D90B5]",
      vid: "https://cdn.refokus.com/website/Cula_promo_new_4_3.mp4",
      description:
        "We immersed ourselves in a 3D world we created to explain how Cula's platform collects data from carbon removal processes and converts them into carbon credit certificates.",
      live: true,
    },
    {
      name: "Layout Land",
      bg: "hover:bg-[#1A1A1A]",
      vid: "https://cdn.refokus.com/refokus-promo/webflow-education-promo.mp4",
      description:
        "An interactive learning game that can educate and entertain you on the basics of web layouts in Webflow",
      live: true,
    },
    {
      name: "TTR",
      bg: "hover:bg-[#0D0971]",
      vid: "https://cdn.refokus.com/website/TTR/TTR%20project%20video%204_3_H.264.webm",
      description:
        "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design.",
      live: true,
    },
    {
      name: "Maniv",
      bg: "hover:bg-[#091529]",
      vid: "https://cdn.refokus.com/website/Maniv-Compressed.mp4",
      description:
        "A global early-stage venture fund partnering with founders to advance cleaner, safer, and more sustainable movement of people and goods.",
      live: true,
    },
  ];

  const [pos, setPos] = useState(0)

  const mover = (val)=>{
    setPos(val*17)
  }

  return (
    <div className="mt-[4vw] relative">
      {productData.map((elem, idx) => (
        <Product key={idx} productData={elem} index={idx} mover={mover} />
      ))}
      <div className="absolute top-0 w-full h-full pointer-events-none">
        <motion.div 
        initial={{y: pos, x: "-50%"}}
        animate={{y: pos+'vw'}}
        transition={{ease: [.76, 0, .24, 1], duration: .6}}
        className="box absolute w-[25vw] h-[17vw] left-[40%] overflow-hidden rounded-xl bg-sky-100">
          {productData.map((elem, idx)=>(<motion.div key={idx} className="w-full h-full overflow-hidden" animate={{y: -pos+'vw'}} transition={{ease: [.76, 0, .24, 1], duration: .5}} >
            <video src={elem.vid} controls autoPlay loop muted ></video>
          </motion.div>))}
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
