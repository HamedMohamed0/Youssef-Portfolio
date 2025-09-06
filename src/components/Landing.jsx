import { PiCaretDoubleDownDuotone } from "react-icons/pi";
import { PiInstagramLogoThin } from "react-icons/pi";
import { PiFacebookLogoThin } from "react-icons/pi";
import { PiLinkedinLogoThin } from "react-icons/pi";
import { PiGithubLogoThin } from "react-icons/pi";
import { Spotlight } from "../components/Aceternity UI/Spotlight";

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      <Spotlight />
      <div className="landing pt-44 max-lg:pt-24 container h-lvh w-full m-auto flex items-center justify-center gap-28 max-lg:gap-[4.5rem] overflow-hidden">
        {/* <BackgroundBeams/> */}
        {/* Start info */}
        <div className="info w-fit text-white">
          <h1 className=" leading-snug nico text-5xl">
            Hello There,
            <br />
            It's <span className="text-primary">Youssef</span>
          </h1>
          <p className="text-xl mt-3 leading-normal nico max-lg:mt-8 max-lg:text-center max-md:text-xl max-sm:text-sm">
            I'm a Cybersecurity Instructor, UI/UX Designer, and SOC Analyst,
            focused on secure, intuitive digital experiences and cybersecurity
            training.
          </p>
        </div>
        {/* End info */}
        {/* Start CV */}
        <a
          href="https://drive.google.com/file/d/1e7Zbm52bREvEoy70VmvJMPihzGjkIBBm/view?usp=drive_link"
          target="_blank"
          className="cv glass-effect flex items-center flex-col gap-1 relative p-3  w-20 h-20 rounded-full duration-300 hover:-translate-y-2 after:bg-gradient-to-r before:bg-gradient-to-r"
        >
          <h3 className=" nico text-lg max-sm:text-sm text-white font-bold">
            CV
          </h3>
          <PiCaretDoubleDownDuotone className=" w-24 h-24 max-sm:w-6 max-sm:h-6  text-white" />
        </a>
        {/* End CV */}
        {/* Start Image  */}
        <div className="w-1/2">
          <img src="imgs/youssef.png" className="rounded-full" alt="" />
        </div>
        {/* End Image  */}
        {/* Start Lines */}
        {/* <div className="left-lines absolute left-4 hidden lg:block">
          <ul className="flex justify-between gap-32 flex-col  ">
            <li className="line h-16 w-1 my-bg-gradient inline-block -rotate-45 rounded-full"></li>
            <li className="line h-16 w-1 my-bg-gradient inline-block -rotate-45 rounded-full"></li>
            <li className="line h-16 w-1 my-bg-gradient inline-block -rotate-45 rounded-full"></li>
          </ul>
        </div> */}
        {/* End Lines */}
        {/* Start Social */}
        <div className="right-social absolute lg:right-6 max-lg:bottom-0 max-lg:relative ">
          <ul className="flex justify-between gap-32 flex-col max-lg:flex-row  max-sm:gap-16 ">
            <li className="line ">
              <a
                href="https://www.instagram.com/hamed_elmaslamy/?hl=en"
                target="_blank"
              >
                <PiInstagramLogoThin className="w-10 h-10 text-white duration-300 hover:-translate-y-2" />
              </a>
            </li>
            <li className="line ">
              <a
                href="https://www.facebook.com/hamedmohamed.elmaslamy/"
                target="_blank"
              >
                <PiFacebookLogoThin className="w-10 h-10 text-white duration-300 hover:-translate-y-2" />
              </a>
            </li>
            <li className="line ">
              <a
                href="https://www.linkedin.com/in/hamed-mohamed-949b18243/"
                target="_blank"
              >
                <PiLinkedinLogoThin className="w-10 h-10 text-white duration-300 hover:-translate-y-2" />
              </a>
            </li>
            <li className="line ">
              <a href="https://github.com/HamedMohamed0" target="_blank">
                <PiGithubLogoThin className="w-10 h-10 text-white duration-300 hover:-translate-y-2" />
              </a>
            </li>
          </ul>
        </div>
        {/* End Social */}
      </div>
    </div>
  );
}
