import React from 'react'
import './Card.css'
import mern from '../../assets/mern.png'

const Card = ({title, image}) => {
  return (
    <div className="card">
      <h1>{title}</h1>
      <div className="hovercard">
        <img src={image} alt="mern" />
      </div>
    </div>
  )
}

export default Card