import { Timeline } from "../components/Aceternity UI/Timeline";

export default function TimelineDemo() {
  const data = [
    {
      title: "2022",
      content: (
        <div>
          <p className="mb-8 text-xl font-normal text-neutral-800 nico dark:text-neutral-200">
            Entrepreneurship CIB
          </p>
          <div className="glass-effect rounded-xl p-5">
            <img
              src="imgs/cib.svg"
              alt="startup template"
              width={500}
              className=" w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] "
            />
          </div>
        </div>
      ),
    },
    {
      title: "2023",
      content: (
        <div>
          <p className="mb-8 text-xl font-normal text-neutral-800 nico dark:text-neutral-200">
            Big Data Essentials
          </p>
          <div className="glass-effect rounded-xl p-5">
            <img
              src="imgs/bigdata.svg"
              alt="startup template"
              width={500}
              className=" w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] "
            />
          </div>
        </div>
      ),
    },
    {
      title: "2024",
      content: (
        <div>
          <p className="mb-8 text-xl font-normal text-neutral-800 nico dark:text-neutral-200">
            Certified Network Defender (CND)
          </p>
          <div className="glass-effect rounded-xl p-5">
            <img
              src="imgs/cnd.svg"
              alt="startup template"
              width={500}
              className=" w-full rounded-lg object-cover shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset] "
            />
          </div>
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip mb-52">

      <Timeline data={data} />
    </div>
  );
}
