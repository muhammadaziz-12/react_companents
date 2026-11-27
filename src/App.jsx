
import React from 'react'

import Header from './components/header/header'
import Card from './components/card/card'
import Footer from './components/footer/footer'

import './App.css'

function App() {

  const products = [
    {
      id: 1,
      name: 'Phone',
      price: 500,
      icon: '📱'
    },
    {
      id: 2,
      name: 'Laptop',
      price: 900,
      icon: '💻'
    },
    {
      id: 3,
      name: 'Watch',
      price: 200,
      icon: '⌚'
    }
  ]

  return (
    <div className="container">

      <Header />

      <div className="cards">
        {products.map((item) => (
          <Card
            key={item.id}
            name={item.name}
            price={item.price}
            icon={item.icon}
          />
        ))}
      </div>

      <Footer />

    </div>
  )
}

export default App
