
import React from 'react'
import Btn from '../button/btn'
import './card.css'

function Card({ name, price, icon }) {
  return (
    <div className="card">

      <div className="product-icon">
        {icon}
      </div>

      <h3>{name}</h3>

      <p>${price}</p>

      <Btn />

    </div>
  )
}

export default Card
