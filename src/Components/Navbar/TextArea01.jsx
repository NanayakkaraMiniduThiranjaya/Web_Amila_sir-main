import React from 'react'
import './TextArea01.css'
import aj from '../../assets/aj.png'
import name from '../../assets/name.svg'
import white from '../../assets/name-white.svg'

const TextArea01 = ({theme,setTheme}) => {

  const toggle_mode = ()=>{
    theme == 'light' ? setTheme('dark') : setTheme('light');
  }
  return (
      <>
      <div className="main">
        <div className="AJ"> 
          <img id="myImage" src={theme == 'light' ? name : white} alt="name Image" />
          <p>
          I believe in visionary thinking and very much satisfied to cater to the needs of my citizens. I firmly believe that a dynamic entrepreneur should do his best to lift the living standards of his own people. I am humbly proud that I have opened living avenues for many of my citizens and it is with a happy frame of mind I see them growing.
          </p>
          <br />
          <button><a href="https://www.linkedin.com/search/results/all/?heroEntityKey=urn%3Ali%3Afsd_profile%3AACoAACQQvVwB7KmmxsoWeHR9a2DlMX2e5ME5KFU&keywords=Amila%20Jayanath&origin=ENTITY_SEARCH_HOME_HISTORY&sid=QhW">Schedule a meeting</a></button> 
        </div>
        <div className="img">
          <img src={theme == 'light' ? aj : aj} alt="AJ" />
        </div>       
      </div>
    </>
  )
}

export default TextArea01