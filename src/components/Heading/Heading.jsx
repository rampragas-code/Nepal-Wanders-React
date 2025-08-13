import React from "react";

function Heading(props) {
  console.log(props.title);
  return (
    <div>
      <h3 className="font-semibold text-[30px]">{props.heading}</h3>
      <p className="text-[18px] text-[#5a564f] py-3">
         {props.paragraph}
      </p>
      <button className="bg-[#5a564f] text-white text-[20px] px-6 py-2 rounded-full mt-4 hover:bg-[#ff9f1c] transition duration-300">
        {props.button}
      </button>
    </div>
  );
}

export default Heading
