import { PiAlienThin } from "react-icons/pi";
import { PiCircleDashedThin } from "react-icons/pi";
import { PiCircuitryThin } from "react-icons/pi";
import { useColor } from "../lib/colorsContext";
export default function AboutMe() {
  const { primary, secondary } = useColor();
  return (
    <>
      <div id="aboutme" className="about-me container mx-auto mt-14">
        {/* Start Header */}
        <h2 className="header-text text-primary flex flex-col gap-4 ">
          About Me
          <br />
          <span className="font-sans font-light text-5xl">私について</span>
        </h2>
        {/* End Header */}
        {/* Start About Me */}
        <div className="flex items-center gap-8 justify-between max-lg:flex-col">
          <div className="info flex justify-between items-center gap-7 relative">
            {/* Start paragraph */}
            <div className="relative z-30 glass-effect p-7 rounded-xl">
              <div className="paragraph relative z-20 ">
                <p className="text-white max-lg:text-center max-md:text-md lg:text-lg max-sm:text-sm max-sm:leading-loose nico ">
                  I am a cybersecurity student and instructor, SOC Analyst,
                  UI/UX Designer, and WordPress Developer. I practice on
                  TryHackMe, Hack The Box, and PortSwigger and hold
                  certifications in CEH, CND, CHFI, and CyberOps. I excel in
                  website security, user interface design, WordPress
                  development, and writing clean Python scripts. My dedication
                  to continuous learning and hands-on experience drives my
                  success in cybersecurity.
                </p>
              </div>
            </div>
            {/* End paragraph */}
            {/* Start Icons */}
            <span
              style={{ color: primary }}
              className=" absolute -bottom-0 -left-14 -rotate-45 -z-50 max-sm:hidden"
            >
              <PiAlienThin className="w-32 h-32" />
            </span>
            <span
              style={{ color: primary }}
              className=" absolute -top-12 left-96 -z-50 max-sm:hidden"
            >
              <PiCircleDashedThin className="w-32 h-32" />
            </span>
            <span
              style={{ color: primary }}
              className={`text-[${primary.toLowerCase()}] absolute top-28 right-96 -z-50 max-sm:hidden`}
            >
              <PiCircuitryThin className="w-32 h-32" />
            </span>
            {/* End Icons */}
          </div>
          <div className=" rounded-xl w-4/5">
            <img className="rounded-xl" src="imgs/We-Heart-It.gif" alt="" />
          </div>
          {/* End About Me */}
        </div>
      </div>
    </>
  );
}
