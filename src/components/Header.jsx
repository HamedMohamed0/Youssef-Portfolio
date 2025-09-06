
import { useColor } from "../lib/colorsContext";
import { Link } from "react-scroll";
import { useState, useEffect } from "react";

export default function Header() {
  const { primary, secondary } = useColor();
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      
      if (isLargeScreen) {
        // For screens >= 1024px: visible when scrolling up, hidden when scrolling down
        setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      } else {
        // For screens < 1024px: visible when scrolling down, hidden when scrolling up
        setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      }
      
      setPrevScrollPos(currentScrollPos);
    };
    // Check for screen size
    const checkScreenSize = () => {
      const largeScreen = window.innerWidth >= 1024;
      setIsLargeScreen(largeScreen);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkScreenSize);
    };
  }, [prevScrollPos, isLargeScreen]);
  
  const HomeSelect = () => {
    const selector = document.querySelector(".glass-selector");
    selector.className =
      "max-lg:left-[88px] max-lg:w-[74px] max-md:left-[114px] glass-selector absolute glass-button h-7 duration-300 lg:hidden";
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const AboutMeSelect = () => {
    const selector = document.querySelector(".glass-selector");
    selector.className =
      "max-lg:left-[166px] max-lg:w-[108px] max-sm:w-24 max-md:left-[192px] max-sm:left-[12px] glass-selector absolute glass-button h-7  duration-300 lg:hidden";
  };
  const SkillsSelect = () => {
    const selector = document.querySelector(".glass-selector");
    selector.className =
      "max-lg:left-[280px] max-lg:w-[78px] max-sm:w-[4.5rem] max-md:left-[307px] max-sm:left-[107px] glass-selector absolute glass-button h-7 duration-300 lg:hidden";
  };
  const ProjectSelect = () => {
    const selector = document.querySelector(".glass-selector");
    selector.className =
      "max-lg:left-[369px] max-lg:w-[100px] max-sm:w-[90px] max-md:left-[395px] max-sm:left-[179px] glass-selector absolute glass-button h-7 duration-300 lg:hidden";
  };
  const WhyMeSelect = () => {
    const selector = document.querySelector(".glass-selector");
    selector.className =
      "max-lg:left-[482px] max-lg:w-[96px] max-md:left-[509px] max-sm:left-[269px] glass-selector absolute glass-button h-7 duration-300 lg:hidden";
  };
  const ContactMe = () => {
    window.scrollTo({
      top: 10000,
      behavior: "smooth",
    });
  };
  return (
    <>
      <header
        className={`container fixed z-50 left-1/2 -translate-x-1/2 mt-7 px-6 py-3 flex justify-between items-center glass-effect rounded-2xl max-lg:bottom-10 max-md:justify-around max-sm:w-[375px] transition-transform duration-300 ${
          visible
            ? "translate-y-0"
            : isLargeScreen
            ? "-translate-y-32"
            : "translate-y-32"
        }`}
      >
        {/* Start Logo */}
        <div className="logo max-lg:w-12 max-sm:hidden">
          <img className="w-5 ml-3" src="logo.svg" alt="" />
        </div>
        {/* End Logo */}
        {/* Start Links */}
        <div className="links">
          <ul className="flex text-white gap-12 max-lg:gap-8 text-2xl max-lg:text-sm max-sm:text-xs max-sm:gap-6 nico ">
            <li className="duration-300 max-sm:hidden lg:hover:-translate-y-1 cursor-pointer">
              <Link onClick={HomeSelect} to="home" smooth={true} duration={500}>
                Home
              </Link>
            </li>
            <li className="duration-300 lg:hover:-translate-y-1 cursor-pointer">
              <Link
                onClick={AboutMeSelect}
                to="aboutme"
                smooth={true}
                duration={500}
              >
                About Me
              </Link>
            </li>
            <li className="duration-300 lg:hover:-translate-y-1 cursor-pointer">
              <Link
                onClick={SkillsSelect}
                to="skills"
                smooth={true}
                duration={500}
              >
                Skills
              </Link>
            </li>
            <li className="duration-300 lg:hover:-translate-y-1 cursor-pointer">
              <Link
                onClick={ProjectSelect}
                to="projects"
                smooth={true}
                duration={500}
              >
                Projects
              </Link>
            </li>
            <li className="duration-300 lg:hover:-translate-y-1 cursor-pointer">
              <Link
                onClick={WhyMeSelect}
                to="whyme"
                smooth={true}
                duration={500}
              >
                Why Me?
              </Link>
            </li>
          </ul>
        </div>
        <div className="glass-selector absolute glass-button w-16 h-7 left-[92px] max-md:left-[119px] max-sm:left-[12px] max-sm:w-24 duration-300 lg:hidden"></div>
        {/* End Links */}
        {/* Start Button */}
        <div className="button hidden md:block max-lg:text-sm ">
          <Link
            to="home"
            smooth={true}
            duration={500}
            onClick={ContactMe}
            className="glass-effect rounded-full px-7 py-2 text-white nico duration-300 hover:transform cursor-pointer"
          >
            Let's Talk
          </Link>
        </div>
        {/* End Button */}
      </header>
      <div className="my-name absolute top-32 left-1/2 transform -translate-x-1/2 w-full text-center z-10">
        <h1
          style={{ color: primary }}
          className=" text-8xl max-lg:text-7xl max-md:text-6xl glitch tracking-widest max-sm:text-5xl"
        >
          Youssef Hossam
        </h1>
      </div>
    </>
  );
}
