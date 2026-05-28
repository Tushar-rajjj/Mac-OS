import { FaUser ,FaGithub,FaLinkedin,FaTwitter} from "react-icons/fa";
// import { FaGithub } from "react-icons/fa";
const PortfolioLeft = () => {
  return (
    <div className="w-1/6 h-full flex flex-col justify-start items-start bg-[#d2d2ff] gap-5 p-3 rounded-l-2xl">
      <div className="w-full h-[10vh] flex justify-start items-center gap-4">
        <div className="w-10 h-10 bg-[#eaeaff] rounded-full flex items-center justify-center">
          <FaUser className="text-gray-600" />
        </div>
        <div className="flex flex-col items-start justify-start">
          <h1 className="text-2xl font-bold">Tushar Kumar</h1>
          <p className="text-sm text-gray-600">Frontend Developer</p>
        </div>
      </div>
      <div className="w-full h-fit my-3">
        <div className="w-full h-10 bg-[#eaeaff] rounded-lg mb-3 flex items-center justify-start px-3 cursor-pointer">
          About
        </div>
        <div className="w-full h-10 bg-[#eaeaff] rounded-lg mb-3 flex items-center justify-start px-3 cursor-pointer">
          Skills
        </div>
        <div className="w-full h-10 bg-[#eaeaff] rounded-lg mb-3 flex items-center justify-start px-3 cursor-pointer">
          Projects
        </div>
        <div className="w-full h-10 bg-[#eaeaff] rounded-lg mb-3 flex items-center justify-start px-3 cursor-pointer">
          Education
        </div>
      </div>
      <div className="w-full h-12 flex justify-center items-center mt-30 bg-[#eaeaff] gap-3 rounded-lg px-4 py-2">
        <a href=""><FaGithub className="text-gray-600 text-2xl"/></a>
        <a href=""><FaLinkedin className="text-[#2166ce] text-2xl"/></a>
        <a href=""><FaTwitter  className="text-[#1da1f2] text-2xl"/></a>
      </div>
      <div className="w-full h-fit flex flex-col justify-start items-center bg-[#eaeaff] rounded-lg px-4 py-3">
        <div className="w-full flex justify-start items-center gap-4 p-2">
          <div className="w-3 h-auto aspect-square bg-green-600 rounded-full"></div>
          <h3 className="text-sm font-medium">Available For Work</h3>
        </div>
        <div className="w-full h-fit p-1 cursor-not-allowed flex justify-center items-center rounded-2xl bg-amber-600 text-amber-50">Actually Learning</div>
      </div>
    </div>
  );
};

export default PortfolioLeft;
