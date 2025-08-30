import { faSun,faMoon} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState, useEffect} from 'react'

export default function ToggleTheme() {
    const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode")
    if (saved !== null) return saved === "true"

    return window.matchMedia("(prefers-color-scheme: dark)").matches
    })

    useEffect(() => {
      
      if(darkMode){
          document.documentElement.classList.add("dark");
      } 
      else{
          document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("darkMode", darkMode)
    }, [darkMode]);
    
  return (
    <button 
        onClick={()=> setDarkMode(!darkMode)}
        className=' h-[35px] w-[35px] rounded-full  border-2 border-black bg-gray-200 hover:bg-white dark:border-gray-200 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-500 transition-colors duration-500 ease-in-out'>
            {darkMode 
            ? <FontAwesomeIcon className="text-yellow-500" icon={faSun} />
            : <FontAwesomeIcon icon = {faMoon}/> }
    </button>
  )
}
