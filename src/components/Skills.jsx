import { useColor } from "../lib/colorsContext";

export default function SKills() {
  const { primary, secondary } = useColor();
  return (
    <>
      <div id="skills" className="skills mx-auto mt-52 mb-52">
        {/* Start Header */}
        <h2 className="header-text text-primary flex flex-col gap-4 ">
          What Skills I Have
          <br />
          <span className="font-sans font-light text-5xl">私のスキル </span>
        </h2>
        {/* End Header */}
        {/* Start Cards */}
        <div className=" container">
          <img src="/imgs/skills.svg" alt="" />
        </div>
        {/* End Cards */}
      </div>
    </>
  );
}