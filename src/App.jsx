import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router} from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import TextArea01 from './Components/Navbar/TextArea01'
import TextArea02 from './Components/Navbar/TextArea02'
import TextArea03 from './Components/Navbar/TextArea03'
import TextArea04 from './Components/Navbar/TextArea04'
import TextArea05 from './Components/Navbar/TextArea05'
import TextArea06 from './Components/Navbar/TextArea06'
import TextArea07 from './Components/Navbar/TextArea07'
import TextArea08 from './Components/Navbar/TextArea08'
import TextArea09 from './Components/Navbar/TextArea09'
import FAQ from './Components/Navbar/FAQ'

const App = () => {

  const current_theme = localStorage.getItem('current_theme');
  const [theme, setTheme] = useState(current_theme ? current_theme : 'light');

  useEffect(() =>{
    localStorage.setItem('current_theme', theme);
  },[theme])

  return (
    <>
        <div className={`container ${theme}`}>
            
            <Router>
                <Navbar theme={theme} setTheme={setTheme}/>
            </Router>
            
            <div>
                <TextArea01 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea02 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea03 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea04 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea05 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea06 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea07 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea08 theme={theme} setTheme={setTheme}/>
            </div>

            <div>
                <TextArea09 theme={theme} setTheme={setTheme}/>
            </div>

            <div className='Accordion'>
                <FAQ theme={theme} setTheme={setTheme}/>
            </div>

        </div>
    </>  
    )
}

export default App