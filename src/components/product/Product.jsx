import Button from "../Button";

const Product = ({ productData, index, mover }) => {
  return (
    <div className={`w-full py-auto px-[3vw] h-[17vw] text-white items-center ${productData.bg} transition duration-500 ease-in-out`}>
      <div onMouseEnter={()=>{mover(index)}} className=" mx-auto flex items-center justify-between h-full">
        <h2 className="text-[3vw]">{productData.name}</h2>
        <div className="desc w-1/3">
          <p className="w-2/3 satoshi-l mb-[1.5vw]">{productData.description}</p>
          <Button title="Live Website" />
        </div>
      </div>
    </div>
  );
};

export default Product;
