import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import { Navbar } from './Components/Header/Navbar'
import { About } from './Components/Header/About'
import { Home } from './Components/Header/Home'
import { Card } from './Components/Header/Card'
import { Product } from './Components/Header/Product'
import { MoreInfo } from './Components/Header/MoreInfo'
import { Contect } from './Components/Header/Contect'
import { Login } from './Components/Header/Login'
import { Footer } from './Components/Footer/Footer'
// import { ShopCategory } from './Components/Header/ShopCategory'
import Banner_img from '/src/assets/img/men-banner.gif'
import Women_img from '/src/assets/img/women.gif'
import kids_img from '/src/assets/img/kids-banner.webp'
import { Bredcrums } from './Components/Bredcrums/Bredcrums'
import { CardOption } from './CardOption/CardOption'




function App() {

  return (
    <>
  
  <div className="nav"> 
 <Router>
<Navbar/>  
<Routes>
<Route path='/' element={<Home/>}/>
 <Route path='/men' element={<About category={"Men"} banner = {Banner_img}/>}/>
 {/* <Route path='/mens' element={<ShopCategory category={"Men"} />}/> */}
 <Route path='/women' element={<Card category={"Women"} banner = {Women_img}/>}/>
 <Route path='/kids' element={<Product category={"kids"} banner={kids_img}/>}/>
 <Route path='/product/:id' element={<Bredcrums/>}/>
 <Route path='/allproduct' element={<MoreInfo/>}/>
 <Route path='/contect' element={<Contect/>}/>
  <Route path='/login' element={<Login/>}/>
  <Route path='/cardoption' element={<CardOption/>}/>
</Routes>
<Footer/>
  </Router>   
  </div>
      
    </>
  )
}

export default App
