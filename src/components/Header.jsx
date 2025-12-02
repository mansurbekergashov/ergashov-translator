import { useEffect, useState } from "react";
import book from "/src/assets/book-icon.svg";
import halfMoonLight from "/src/assets/half-moon-light.svg";
import halfMoonDark from "/src/assets/half-moon-dark.svg";
import switchOff from "/src/assets/switchOff.svg";
import switchOn from "/src/assets/switchOn.svg";

export default function Header({font, setFont, dark, setDark}) {

  useEffect(() => {
    document.body.style.fontFamily = font;
  }, [font]);


  return (
    <div style={{ fontFamily: font }} className="">
      {/* HEADER */}
      <div className="flex justify-between container items-center pt-15 mx-auto lg:w-220 md:w-150 sm:w-120 max-sm:w-70">
        <img src={book} alt="Book Icon" />
        <div className="flex gap-6">
          <select className="text-[18px] font-bold bg-white border-transparent rounded-md outline-none dark:bg-[#151515]" value={font} onChange={(e) => setFont(e.target.value)}>
            <option value="sans-serif">Sans Serif</option>
            <option value="serif">Serif</option>
            <option value="monospace">Mono</option>
          </select>

          <button onClick={()=>setDark(!dark)}>
            { dark ? <img  src={switchOn} /> : <img src={switchOff}/>}
          </button>
          
          {dark ? <img src={halfMoonDark} onClick={()=>setDark(!dark)}/> : <img src={halfMoonLight} onClick={()=>setDark(!dark)}/>}
        </div>
      </div>
    </div>
  );
}
