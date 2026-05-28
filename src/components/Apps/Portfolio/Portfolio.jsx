import React from "react";
import AppsTop from "../AppsTop";
import PortfolioLeft from "./PortfolioLeft";
import PortfolioRight from "./PortfolioRight";

const Portfolio = (props) => {
  return (
    <div id="closeMenu" className={`w-full h-full ${props.display} flex-col justify-start items-center z-10 relative`}>
      <AppsTop name={"Portfolio"} />
      <div className="w-full h-full flex flex-col justify-start items-center rounded-t-none rounded-2xl bg-[#d2d2ff] border-3 border-[#66666673] ">
        <div className="w-full h-full flex justify-center items-center">
          <PortfolioLeft />
          <div className="w-0.5 h-full bg-[#66666673]"></div>
          <PortfolioRight />
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
