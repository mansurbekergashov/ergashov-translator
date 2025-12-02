import { useEffect, useState } from "react";
import Home from "./Home";
import Header from "./components/Header";

export default function App() {
  const [font, setFont] = useState("sans-serif");
  const [dark, setDark] = useState(false);

  useEffect(()=>{
    if (dark){
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

  }, [dark])
  
  return (
    <div style={{fontFamily: font}} className="bg-white dark:bg-[#050505] text-[#050505] dark:text-white h-screen">
      <Header font={font} setFont={setFont} dark={dark} setDark={setDark}/>
      <Home  font={font} />
    </div>
  );
}
