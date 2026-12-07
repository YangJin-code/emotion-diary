import React from 'react'
import './Header.css'

const Header = ({title, leftChild,rightChild}) => {
  return (

    <header className='Header'>
      <div className="header_date">
        <h1>🍽️ 양진의 오늘의 식단 일기 🍽️</h1>
        

        <h2>
          📆 오늘은 {new Date().toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
          })} 📆
        </h2>
      </div>
      
      <div className="header_bottom">
        <div className="header_left">{leftChild}</div>
        <div className="header_center">{title}</div>
        <div className="header_right">{rightChild}</div>
      </div>
    </header>
  )
}

export default Header