import { motion } from "motion/react";

const Marquee = ({ imgs, direction = "left" }) => {
  
  return (
    <div className="flex gap-[3vw] w-full overflow-hidden">
      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0" }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex w-fit py-[1.5vw] gap-[3vw] whitespace-nowrap flex-shrink-0 pl-[3vw]"
      >
        {imgs.map((elem, idx) => (
          <img key={idx} className="w-[11.11vw] flex-shrink-0" src={elem} />
        ))}
      </motion.div>

      <motion.div
        initial={{ x: direction === "left" ? "0" : "-100%" }}
        animate={{ x: direction === "left" ? "-100%" : "0" }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        className="flex w-fit py-[1.5vw] gap-[3vw] whitespace-nowrap flex-shrink-0"
      >
        {imgs.map((elem, idx) => (
          <img key={idx} className="w-[11.11vw] flex-shrink-0" src={elem} />
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;