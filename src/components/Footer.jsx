const Footer = () => {
  let bottomData = ["Privacy Policy", "Cookie Policy", "Impressum", "Terms"];
  let data1 = ["Socials", "Instagram", "Twitter (X?)", "LinkedIn"];
  let data2 = ["Sitemap", "Home", "Work", "Careers", "Contact"]
  return (
    <div className="w-full satoshi-m">
      <div className="max-w-screen-xl mx-auto">
        <div className="topPart flex justify-between items-center my-[2vw]">
          <h1 className="text-[12vw] font-medium leading-none">refokus.</h1>
          <div className="flex w-[35%] gap-[3vw]">
            <div>
                {data1.map((elem, idx)=>(
                    idx === 0? <h6 key={idx} className={`text-[#A1A1A9] text-[1.1vw] mb-[1vw] `}>{elem}</h6>:
                    <h6 key={idx} className={`text-[#A1A1A9] text-[1.1vw] text-nowrap`}>{elem}</h6>
                ))}
            </div>
            <div>
                {data2.map((elem, idx)=>(
                    idx === 0? <h6 key={idx} className={`text-[#A1A1A9] text-[1vw] mb-[1.1vw]`}>{elem}</h6>:
                    <h6 key={idx} className={` text-[1.1vw]`}>{elem}</h6>
                ))}
            </div>
            <div className="flex items-center">
                <p className="text-end text-[1.1vw] leading-[1.3vw]">Refokus is a pioneering digital agency driven by design and empowered by technology.</p>
            </div>
          </div>
        </div>
        <div className="bottomPart flex gap-[2vw] pb-[1vw]">
          {bottomData.map((elem, idx) => (
            <h6 className="text-[#A1A1A9] text-[1vw]" key={idx}>
              {elem}
            </h6>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
