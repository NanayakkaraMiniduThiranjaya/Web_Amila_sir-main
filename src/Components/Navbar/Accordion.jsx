import React, { useState } from 'react'
import './Accordion.css'

const Accordion = () => {

  const[selected, setSelected] = useState(null)

  const toggle = (i) => {
    if (selected == i) {
      return setSelected(null)
    }

    setSelected(i)

  }

  return (
    <div className='accordion'>
      {data.map((item, i) => (
          <div className='item'>
            <div className='title' onClick={() => toggle(i)}>
              <h2>{item.question}</h2>
              <span>{selected == i ? '-' : '+'}</span>
            </div>
            <div className={selected == i ? 'content show' : 'content'}>{item.answer}</div>
          </div>
      ))}
    </div>
  )
}

const data =[
  {
    question: 'Question1',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question2',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question3',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question4',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question5',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question6',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question7',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },
  {
    question: 'Question8',
    answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident debitis illum facilis voluptates alias fuga, ducimus dolore porro libero, ipsam quisquam laboriosam animi perspiciatis. Amet animi accusamus explicabo deserunt ducimus.'
  },

]

export default Accordion