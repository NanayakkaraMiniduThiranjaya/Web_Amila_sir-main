import React from 'react'
import './TextArea02.css'

const TextArea02 = ({theme,setTheme}) => {

  const toggle_mode = ()=>{
    theme == 'light' ? setTheme('dark') : setTheme('light');
  }

  return (
    <>
      <div className="D1">
            <h2>How do I set a default paragraph style</h2>
            <p>What happens if I select "Remove from gallery" on the first ("Normal") style?  Does it disappear forever?  Can it be
            retrieved again later?  Would that make the second style become the default? </p>
        </div>
    </>
  )
}

export default TextArea02