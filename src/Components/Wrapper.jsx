import React, { createContext, useState } from 'react'
export const ChangeTheme = createContext(null)
const Wrapper = (props) => {
    const [theme, setTheme] = useState("dark")

    const ThemeToggler = ()=>{
        setTheme(theme==="dark"?"light":"dark")
    }
  return (
   
    <ChangeTheme.Provider value={{theme, ThemeToggler}}>{props.children}</ChangeTheme.Provider>
  )
}

export default Wrapper