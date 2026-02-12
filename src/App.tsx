import { createContext, useContext, useState } from 'react'
import { Moon, Sun} from 'lucide-react'
import { Hero } from './components/Hero'
import { NavBar } from './components/Navbar'
import { About } from './components/About'
import Projects from './components/Projects'
import './App.css';
import ContactMe from './components/ContactMe'
import Footer from './components/Footer'
type ThemeContextType = {
  darkMode:boolean;
  setDarkMode:React.Dispatch<React.SetStateAction<boolean>>;
}

const ThemeContext= createContext<ThemeContextType|null>(null);

function App() {
  const [darkMode,setDarkMode]=useState(true);



  return (
    <ThemeContext value={{darkMode,setDarkMode}}>
      <div>
        <NavBar/>
        <div className="navbar-placeholder"></div>
        <Hero/>
        <About/>
        <Projects/>
        <ContactMe/>
        <Footer/>
      </div>
    </ThemeContext>
  )
}

export default App




export function ToggleTheme(){

  const ctx = useContext(ThemeContext);

  if(!ctx) throw new Error("No context of type ThemeContext found!");

  const {darkMode,setDarkMode} = ctx;

  function toggleTheme(){
    setDarkMode(theme=>!theme);
  }

  return  <div className='toggle-theme'>
            <button className='toggle-btn' onClick={toggleTheme}>
            {darkMode?<Moon color="silver" size='26px'/>:<Sun color="gold" size='26px'/>}
            </button>
          </div>
}
