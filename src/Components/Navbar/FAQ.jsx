import React from 'react'
import Accordion from './Accordion'
import './FAQ.css'

const FAQ = () => {
  return (

    <>
        <div className='FAQ' id='FAQ'>
            <h1>Frequently Asked Questions</h1>
        </div>

        <div className='ACC'>
            <Accordion/>
        </div>

    </>
  )
}

export default FAQ