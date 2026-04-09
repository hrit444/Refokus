import { IoIosReturnRight } from "react-icons/io";

const Button = ({title="Start a Project"}) => {
  return (
    <div className="bg-[#F1ECFF] w-fit flex justify-between gap-[1vw] items-center px-[1.5vw] py-[.5vw] text-black rounded-full">
      <span className="text-[1vw]">{title}</span>
      <IoIosReturnRight style={{fontSize: "1.3vw"}}  />
    </div>
  );
};

export default Button;
