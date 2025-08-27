import React, { useState } from 'react'
import './Navbar.css'
import AJ_dark from '../../assets/AJ_dark.png'
import AJ_white from '../../assets/AJ_white.png'
import toggle_light from '../../assets/night.png'
import toggle_dark from '../../assets/day.png'
import { FaBars, FaTimes } from "react-icons/fa";


const Navbar = ({theme,setTheme}) => {

    const [isMobile, setIsMobile] = useState(false);

    const toggle_mode = ()=>{
      theme == 'light' ? setTheme('dark') : setTheme('light');
    }

  return (
    <div className='navbar'>

        <button className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
          {isMobile ? (<FaTimes/>) :(<FaBars/>)}
        </button>

        <a href=""><img src={theme == 'light' ? AJ_dark : AJ_white} alt="" className='logo' /></a>

        <ul className={isMobile ? "mobile-nav-links" : "nav-links"} onClick={() => setIsMobile(false)}>
          <li><a href="#">ABOUT ME</a></li>
          <li><a href="#FAQ">FAQ</a></li>
          <li><a href="#BLOG">BLOG</a></li>
          <li><a href="#FEATURES">FEATURES</a></li>
          <button className="nav-button"><a href="https://www.linkedin.com/search/results/all/?heroEntityKey=urn%3Ali%3Afsd_profile%3AACoAACQQvVwB7KmmxsoWeHR9a2DlMX2e5ME5KFU&keywords=Amila%20Jayanath&origin=ENTITY_SEARCH_HOME_HISTORY&sid=QhW">Schedule a meeting</a></button>
        </ul>


        <img onClick={()=>{toggle_mode()}} src={theme == 'light' ? toggle_light : toggle_dark} alt="" className='toggle-icon' />
    </div>
  )
}

export default Navbar