import React from 'react'
import './TextArea09.css'
import s1 from '../../assets/1.webp'
import s2 from '../../assets/3.webp'

const TextArea09 = () => {
  return (
    <>
      <div className="gallery">
        <br />
        <h2>Our Gallery</h2>
        <br />
        <div className="wrapper">
          <div className="marquee">
            <div className="marquee__group">
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
            </div>

            <div aria-hidden="true" className="marquee__group">
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
            </div>
          </div>

          <div className="marquee marquee--reverse">
            <div className="marquee__group">
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
            </div>

            <div aria-hidden="true" className="marquee__group">
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
              <img src={s1} alt="Gallery image" />
              <img src={s2} alt="Gallery image" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TextArea09