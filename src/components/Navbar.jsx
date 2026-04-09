import Button from "./Button";

const Navbar = () => {
  return (
    <div className="fixed bg-transparent w-screen z-[999]">
      <div className="sticky z-[999] bg-[#161618] max-w-screen-xl mx-auto flex items-center justify-between py-[1.6vw] satoshi-l border-b border-[#52525B]">
        <div className="left-nav flex gap-[5vw]">
          <img
            src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
            alt=""
            className="h-[1.45vw]"
          />

          <div className="links flex items-center gap-[4vw] text-[.95vw]">
            {["Home", "Work", "Careers", "", "News"].map((elem, idx) =>
              elem.length === 0 ? (
                <span
                  key={idx}
                  className="inline-block w-[1px] h-[1.5vw] bg-[#52525B]"
                ></span>
              ) : (
                <a href="#" key={idx} className="flex items-center gap-[.5vw]">
                  {idx === 1 && (
                    <span
                      style={{ boxShadow: "0 0 0.25em #00FF19" }}
                      key={idx}
                      className="inline-block h-1.5 w-1.5 rounded-full bg-green-400"
                    ></span>
                  )}
                  {elem}
                </a>
              ),
            )}
          </div>
        </div>
        <Button />
      </div>
    </div>
  );
};

export default Navbar;
