import React from 'react'
import './TextArea04.css'
import p6 from '../../assets/p6.png'

const TextArea04 = () => {
  return (
    <>
        <div className="D3">
            <div className="text-box2">
                <h2>How do I set a default paragraph style</h2>
                <br/>
                <p>What happens if I select "Remove from gallery" on the first ("Normal") style?  Does it disappear forever?  Can it be
                retrieved again later?  Would that make the second style become the default?</p>
                <br/>
                <button className="SMbutton">See More</button>
            </div>
            <div>
                <img id="img2" src={p6}/>
            </div>        
        </div>
    </>
  )
}

export default TextArea04