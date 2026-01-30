import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
import { useNavigate } from 'react-router-dom'


const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className='hero container'>
        <div className='hero-text'>
        <h1>We Ensure Better Education For a Better World</h1>
        <p>Our cutting-edge curriculum is designed to empower students with the knowledge,skills and experiences needed to excel in the dynamic field of education</p>
        <button className='btnn' onClick={() => navigate('/learn-more')}
>Explore More <img src={dark_arrow} alt="" /></button>

        </div>

    </div>
  )
}

export default Hero
