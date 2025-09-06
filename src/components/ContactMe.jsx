
import { useColor } from "../lib/colorsContext";
import React from "react";
import Swal from "sweetalert2";

export default function ContactMe() {

  const { primary, secondary } = useColor();
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "65d7240f-250f-42cb-8382-df0c1044be0e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      Swal.fire({
        title: "Success",
        text: "I will get back to you as soon as possible",
        icon: "success",
        customClass: {
          popup: "glass-effect text-white py-8 rounded-lg nico", // نافذة
          text: "text-white text-sm",
          title: "text-2xl font-bold text-emerald-500", // العنوان
          confirmButton:
            "glass-button text-white px-6 py-2 rounded-full hover:translate-y-[-5px] duration-300", // زر التأكيد
        },
        buttonsStyling: false,
      });
      // event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <>
      <div className="contact container mx-auto mb-28 mt-52">
        <h2 className="header-text text-primary flex flex-col gap-4 ">
          About Me
          <br />
          <span className="font-sans font-light text-5xl">私について</span>
        </h2>
        <div className="form w-full glass-effect p-6 rounded-2xl">
          <form className="flex flex-col gap-4" onSubmit={onSubmit}>
            <div className="name flex flex-col gap-3 ">
              <label
                className="nico text-white text-xl max-sm:text-sm pl-2 "
                htmlFor="name"
              >
                Name
              </label>
              <input
                className="glass-effect px-4 text-white text-lg py-2 rounded-full duration-300 focus:outline-none focus:-translate-y-2 max-sm:placeholder:text-sm max-sm:text-sm nico"
                type="text"
                name="name"
                placeholder="Enter Your Name"
                required
              />
            </div>

            <div className="phone flex flex-col gap-3">
              <label
                className="nico text-white text-xl max-sm:text-sm pl-2 "
                htmlFor="phone"
              >
                Phone
              </label>
              <input
                className="glass-effect px-4 text-white text-lg py-2 rounded-full duration-300 focus:outline-none focus:-translate-y-2 max-sm:placeholder:text-sm max-sm:text-sm nico"
                type="text"
                name="phone"
                placeholder="Enter Your Phone Number"
                required
              />
            </div>

            <div className="email flex flex-col gap-3">
              <label
                className="nico text-white text-xl max-sm:text-sm  pl-2 "
                htmlFor="email"
              >
                Email
              </label>

              <input
                className="glass-effect px-4 text-white text-lg py-2 rounded-full duration-300 focus:outline-none focus:-translate-y-2 max-sm:placeholder:text-sm max-sm:text-sm nico"
                type="email"
                name="email"
                placeholder="Enter Your Email"
                required
              />
            </div>

            <div className="message flex flex-col gap-3">
              <label
                className="nico text-white text-xl pl-2 max-sm:text-sm "
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                className="glass-effect resize-none px-4 text-white h-52 text-lg py-2 rounded-2xl duration-300 focus:outline-none focus:-translate-y-2 max-sm:placeholder:text-sm max-sm:text-sm nico"
                placeholder="Enter Your Message"
                name="message"
                required
              />
            </div>

            <button
              className="nico glass-effect rounded-full text-white text-xl max-sm:text-[16px] py-3 max-sm:py-2 mt-4 duration-300 hover:-translate-y-2"
              type="submit"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
