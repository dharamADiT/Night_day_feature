import React from 'react'

const Navbar = () => {
  return (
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
  )
}

export default Navbar