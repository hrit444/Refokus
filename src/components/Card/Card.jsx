import { MdOutlineArrowRightAlt } from "react-icons/md";
import Button from "../Button";
import { motion } from "motion/react";

const Card = ({ width, topContent, heading, isBigDiv }) => {
  return (
    <motion.div initial={{ padding: "1vw" }} whileHover={{backgroundColor: isBigDiv === true ? '#7444FF' : "#52525B", padding: "1.3vw"}} className={`rounded-xl bg-[#27272A] ${width} flex flex-col justify-between min-h-[23vw]`}>
      <div className="topPart w-full">
        <div className="flex items-center justify-between mb-[.5vw]">
          <h5 className="text-[1.1vw]">{topContent}</h5>
          <MdOutlineArrowRightAlt className="text-[1.7vw]" />
        </div>
        <h4 className="text-[1.8vw] w-[65%]">{heading}</h4>
      </div>
      <div className="bottomPart w-full">
        {isBigDiv === true ? (
          <>
            <h1 className="text-[6vw]">Start a Project</h1>
            <Button title="Contact us" />
          </>
        ) : (
          <p className="text-[#A1A1A9] text-[1.05vw]">Explore what drives our team.</p>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
