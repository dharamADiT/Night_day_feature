import { useContext } from "react"
import { ChangeTheme } from "./Wrapper"




const Home = () => {
    const {theme, ThemeToggler} = useContext(ChangeTheme)
  return (
<div className={`min-h-screen min-w-screen px-10 py-6 ${theme==="dark"?" bg-gray-800 text-white":"bg-white text-black"}`}>
<div className="flex items-center justify-between " >
    <h2 className="text-2xl text-[#27DFB3]">Web-Page</h2>
    <ul className="flex items-center   gap-10 cursor-pointer">
        <li >Home</li>
        <li>Contact</li>
        <li>gallery</li>
        <li>About</li>
    </ul>
 <button onClick={ThemeToggler} className="bg-[#27DFB3] py-1  px-2 capitlize rounded active:scale-95">Change theme</button>
</div>
<h2 className="absolute left-1/2 top-1/2 tranform -translate-x-1/2 -translate-y-1/2 text-2xl  uppercase">My Web Page theme now :-  {theme}</h2>

    </div>
  )
}

export default Home