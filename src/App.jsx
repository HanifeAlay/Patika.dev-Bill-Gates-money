import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Header from './components/Header'
import ProductList from './components/ProductList'
import Receipt from './components/Receipt'

function App() {


  return (
  <div>
    <Header/>
    <ProductList/>
    <Receipt/>
  </div>
  )
}

export default App
