import React from "react";
import frameImage from "../assets/frame.png";

const Template = ({ title, desc1, desc2, image, children }) => (
  <main className="flex w-11/12 max-w-[1160px] py-12 mx-auto gap-12 justify-center lg:justify-between">
    <div className="w-full max-w-[450px]">
      <h1 className="font-semibold text-3xl leading-9.5">{title}</h1>
      <p className="text-lg leading-6.5 mt-4">
        <span className="text-richblack-100">{desc1}</span>
        <br />
        <span className="text-blue-100 italic">{desc2}</span>
      </p>
      {children}
    </div>

    <div className="relative w-full max-w-[450px] hidden lg:block">
      <img src={frameImage} alt="" width={558} height={504} />
      <img src={image} alt="" width={558} height={490} className="absolute -top-4 right-4" />
    </div>
  </main>
);

export default Template;
