import React from 'react'
import './Section4.css'
import logo from "../assets/Rectangle.png"
import logo2 from "../assets/image 3.png"

const Section4 = () => {
  return (
    <>
      <section className='section4'>
        <img src={logo} alt="" />
        <h1>Our mission is to <br /> encourage readiness for all</h1>
        <p>It's our dream that one day, everyday readiness will be quite ordinary <br /> - like brushing your teeth.</p>
        <p>A little bit of effort with a big payoff.</p>
        <button className='Get_Start'>Learn more about us</button>
        <img src={logo2} alt="" />
      </section>
    </>
  )
}

export default Section4