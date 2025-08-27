import React from 'react'
import './TextArea07.css'
import p3 from '../../assets/p3.png'

const TextArea07 = () => {
  return (
    <>
      <div className="D6">
        <div className="text"> 
          <h2>How do I set a default paragraph style</h2>
          <br />
          <p>
            I don't want to diddle around with templates, etc. I don't want to have to select it every time I open a new document. 
            I want to open a blank document and have it come up with that second style in the ribbon ready to go. Right-clicking 
            it does not provide that option.
          </p>
          <br />
          <button>See more</button> 
        </div>
        <div>
          <img src={p3} alt="Description of image" />
        </div>       
      </div>
    </>
  )
}

export default TextArea07
