import React from 'react'
import './TextArea05.css'
import p1 from '../../assets/p1.png'
import video from '../../assets/Miniduvideo.mp4'

const TextArea05 = () => {
  return (
    <>
      <div className="backgroundD">
        <div className="D4">
          <h2>How do I set a default paragraph style</h2>
          <p>
            What happens if I select "Remove from gallery" on the first ("Normal") style? Does it disappear forever? Can it be
            retrieved again later? Would that make the second style become the default?
          </p>
        </div>

        <div className="VI">
          <img src={p1} alt="Description of image" />
          <video src={video} loop muted autoPlay></video>    
        </div>
      </div>
    </>
  )
}

export default TextArea05