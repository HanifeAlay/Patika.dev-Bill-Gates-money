import React from 'react'
import '../style/Header.css'
import { useSelector } from 'react-redux'

function Header() {

    const balance = useSelector((state) => state.shop.balance);

  return (
    <header className='header'>
        <h1 className='header-title'>Spend Bill Gates' Money</h1>

        <div className='header-balance'>
            ${balance.toLocaleString()}
        </div>

    </header>
  )
}

export default Header
