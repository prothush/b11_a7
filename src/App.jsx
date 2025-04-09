import { useEffect, useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import Main from './Components/Main/Main'



function App() {



  const [products, setProducts]= useState([])

  useEffect(()=>{
    fetch("data.json")
    .then(res=> res.json())
    .then(data=>setProducts(data));

  }, [])


  return (
    
    <>
      <Header></Header>
      <Banner></Banner>
      <Main products={products}></Main>
      <Footer></Footer>


    </>
  )
}

export default App
