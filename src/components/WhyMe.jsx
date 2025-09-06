
import { useColor } from "../lib/colorsContext";
import { AnimatedTestimonials } from "./Aceternity UI/AnimatedTestimonials";

export default function Cards() {
  const { primary, secondary } = useColor();
  const testimonials = [
    {
      quote:
        "A good layout system arranges content in a clean, organized way. Auto layout tools position and space elements automatically, keeping everything aligned and balanced. This saves time and makes the website look neat and easy to use.",
      name: "Auto Layout",
      designation: "",
      src: "imgs/layout.svg",
    },
    {
      quote:
        " Clean and thoughtful UI/UX design that makes your website easy to navigate, visually appealing, and enjoyable to use on any device for every type of visitor.",
      name: "UI/UX Design",
      designation: "",
      src: "imgs/uiux.svg",
    },
    {
      quote:
        "Responsive design makes a website look good on all screen sizes. It adjusts the layout, images, and text to fit phones, tablets, and computers. This gives users a smooth experience on any device.",
      name: "Responsive Design",
      designation: "",
      src: "imgs/responsive.svg",
    },
    {
      quote:
        "Subtle animations and smooth transitions that bring your website to life, making every interaction feel natural, engaging, and seamless—without overwhelming the user.",
      name: "Animation & Transitions",
      designation: "",
      src: "imgs/animation.svg",
    },
  ];
  return (
    <>
      <div
        id="whyme"
        className="cards container mx-auto mt-52 max-md:mt-[61.5rem] max-sm:mt-[63.3rem] overflow-hidden"
      >
        <h2 className="header-text text-primary flex flex-col gap-4 ">
          What Will You Get?
          <br />
          <span className="font-sans font-light text-5xl">私について</span>
        </h2>
        <AnimatedTestimonials testimonials={testimonials} />
      </div>
    </>
  );
}
