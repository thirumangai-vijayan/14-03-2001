"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ModeToggle() {
  const [toggle, setToggle] = React.useState(false);
  const { setTheme } = useTheme();
  const ChangeTheme =async (getTheme:any)=>{
    setTheme(getTheme);
    await setToggle(!toggle);
  }

  React.useEffect(() => {
    const getCurrentTheme=localStorage.getItem("theme");
    if(getCurrentTheme === null){
      setTheme("dark");
    }
  });
  return (
    <span>
       {
        toggle ?
        <Moon className="text-gray-900" onClick={() => ChangeTheme("dark")}/>
        :
        <Sun className="text-orange-400" onClick={() => ChangeTheme("light")}/>
       }
    </span>
  )
}
