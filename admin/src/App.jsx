import React from 'react'
import './app.css'
import Navbar from './components/navbar/Navbar.jsx'
import Sidebar from './components/sidebar/Sidebar.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import Add from './pages/add/Add.jsx'
import Orders from './pages/orders/Orders.jsx'
import List from './pages/list/List.jsx'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  const url = "http://localhost:4000"
  return (
    <div>
      <ToastContainer/>
      <Navbar />
      <hr />
      <div className="app-contents">
        <Sidebar />
        <Routes>
          <Route path="/add" element={<Add url={url}/>} />
          <Route path="/list" element={<List url={url}/>} />
          <Route path="/orders" element={<Orders url={url}/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App;
