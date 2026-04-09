import { motion, useScroll } from "motion/react"
import { useState } from "react";

const Work = () => {

  const [images, setImages] = useState([
    {url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef09178195ce0073e38f3_Refokus%20Tools-1.png",top: "50%",left: "50%",isActive: false},
    {url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0accfe1b3e66bc55462_Refokus%20Tools.png", top: "57%", left: "45%", isActive: false },
    {url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0acbc45cb2f4fc5c6b2_Yahoo.png", top: "43%", left: "52%", isActive: false },
    {url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef092455ce2cf591e52d1_Rainfall.png", top: "50%", left: "50%", isActive: false },
    {url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0ac7e7179d210dc41f0_Summon.png", top: "43%", left: "55%", isActive: false },
    {url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0af108a465002975acd_Showcase%20Websites%20(1).png", top: "51%", left: "45%", isActive: false },
  ])

  const { scrollYProgress } = useScroll()

  scrollYProgress.on("change", (scrollValue) => {

    
    function showImages(arr){
      setImages((prev) => (
        prev.map((elem, idx) => (
          arr.indexOf(idx) === -1 ? {...elem, isActive: false} : {...elem, isActive: true}
        ))
      ))
    }

    switch(Math.floor(scrollValue*100)){
      case 0:
        showImages([])
        break;
      case 1:
        showImages([0])
        break;
      case 2:
        showImages([0, 1])
        break;
      case 3:
        showImages([0, 1, 2])
        break;
      case 4:
        showImages([0, 1, 2, 3])
        break;
      case 5:
        showImages([0, 1, 2, 3, 4])
        break;
      case 6:
        showImages([0, 1, 2, 3, 4, 5])
        break;
    }
  })

  return (
    <div className="w-full">
      <div className="relative max-w-screen-xl mx-auto pb-[10vw] text-center overflow-hidden">
        <h1 className="satoshi-m xl:text-[40vw] mt-[10vw] font-medium leading-none select-none 2xl:text-[30vw]">
          work
        </h1>
        <p className="opacity-70 text-[1.5vw] leading-[1.5]">
          Web Design, Webflow Development, Creative Development
        </p>
        <div className="absolute top-0 h-full w-full">
          {images.map((elem, idx) => (
            
            elem.isActive && 
            <img key={idx} className="w-[19vw] rounded-[1vw] absolute -translate-x-1/2 -translate-y-1/2" src={elem.url} style={{ top: elem.top, left: elem.left }} alt=""/>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
