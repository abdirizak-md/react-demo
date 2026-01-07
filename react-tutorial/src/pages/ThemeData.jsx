import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext();

function ThemeProvider({children}) {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}


function ThemeButton() {
  const {theme, setTheme} = useContext(ThemeContext);

  return (
    <button className={theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"}
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      theme toggle
    </button>
  )
}

function ThemeData() {
  return (
    <ThemeProvider>
      <ThemeButton />
    </ThemeProvider>
  )
}

export default ThemeData