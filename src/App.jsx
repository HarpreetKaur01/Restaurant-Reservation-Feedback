import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import viteLogo from '/vite.svg'
import './App.css'
import RestaurantForm from './RestaurantForm.jsx'

function App() {
  

  return (
    <>
      <RestaurantForm/>
      <ToastContainer/>
    </>
  )
}

export default App
