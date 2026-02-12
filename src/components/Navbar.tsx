import { useEffect, useRef, useState } from "react";
import { ToggleTheme } from "../App";
import { ChevronDown } from "lucide-react";
import './../styles/navbar.css'

export function NavBar(){

  const [expandDropDown,setExpandDropDown]=useState(false)

  const dropDownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement |null>(null);

  function scrollIntoSection(id:string){

    const section = document.getElementById(id);
    if(!section) return;

    section.scrollIntoView({
      behavior:"smooth",
      block:"start",
    })

  }


  useEffect(()=>{
    function handleClickOutside(e:MouseEvent){
      if(
        expandDropDown &&
        dropDownRef.current &&
        buttonRef.current &&
        !dropDownRef.current.contains(e.target as Node) &&
        !buttonRef.current.contains(e.target as Node)
      ){
        setExpandDropDown(false);
      }

    }
      document.addEventListener('mousedown',handleClickOutside);

      return ()=>document.removeEventListener('mousedown',handleClickOutside);
  },[expandDropDown]);


  useEffect(()=>{

    if(!expandDropDown) return;

    function handleScroll(){
      setExpandDropDown(false);
    }

    window.addEventListener('scroll',handleScroll,{passive:true})
    return ()=> window.removeEventListener('scroll',handleScroll);
    },[expandDropDown])

  useEffect(() => {
    if (!expandDropDown) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setExpandDropDown(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [expandDropDown]);

    
  return <div>
          <nav className='navbar'>
            <Logo/>
            <div className='navbar-subItems'>
              <ul>
                <li onClick={()=>{scrollIntoSection("about")}}>About</li>
                <li onClick={()=>{scrollIntoSection("project")}}>Project</li>
                <li onClick={()=>{scrollIntoSection("contact")}}>Contact Me</li>
              </ul>
              <VerticalSepeator margin='0 0.5rem' color='red'/>
              <ToggleTheme/>
            </div>
          </nav>
          <nav className='navbar-small'>
            <Logo/>
            <button ref={buttonRef} className={`navbar-small-btn ${expandDropDown ? "open" : ""}`}
              onClick={() => setExpandDropDown(x => !x)} 
            >
                <ChevronDown size="28px" />
            </button>
            <div ref={dropDownRef} className={`navbar-small-subItem ${expandDropDown ? "open" : ""}`}> 
              <ul>
                <li onClick={() => {setExpandDropDown(false),scrollIntoSection("about")}}>About</li>
                <li onClick={() => {setExpandDropDown(false),scrollIntoSection("project")}}>Project</li>
                <li onClick={() => {setExpandDropDown(false),scrollIntoSection("contact")}}>Contact Me</li>
              </ul>
            </div>  
            <VerticalSepeator  margin='0 0.5rem' color='red' />
            <ToggleTheme/>
          </nav>
        </div> 
}

export function  VerticalSepeator ({ height = "1.5rem", color = "rgba(0,0,0,0.2)", margin = "0 1rem" }){
  return (
    <div
      style={{
        width: "1px",
        height,
        backgroundColor: color,
        margin,
        alignSelf: "center",
        flexShrink: 0,
  
      }}
    />
  );
};



export function Logo(){
  return <span className='logo'><span className='logo-bracket'>[</span>GOUTHAM<span className='logo-bracket' >]</span></span>
}
