import React from 'react'
import './TextArea03.css'
import p5 from '../../assets/p5.png'

const TextArea03 = ({theme,setTheme}) => {

  const toggle_mode = ()=>{
    theme == 'light' ? setTheme('dark') : setTheme('light');
  }

  return (
    <>
      <div className="D2">
          <div>
            <img src={p5} alt="Description of image" id='i1' />
          </div>
          <div className="text-box1">
            <h2>How do I set a default paragraph style</h2>
            <br />
            <p>
                What happens if I select "Remove from gallery" on the first ("Normal") style? Does it disappear forever? Can it be
                retrieved again later? Would that make the second style become the default?
            </p>
            <br />
            <button className="SMbutton">See More</button>
          </div>
        </div>
    </>
  )
}

export default TextArea03

