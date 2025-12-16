import React from 'react'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import AddProduct from './components/product/AddProduct.jsx'
import ExistingProduct from './components/product/ExistingProduct.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/home/Home.jsx'
import EditProduct from './components/product/EditProduct.jsx'
import NavBar from './components/layout/NavBar.jsx'
import Footer from './components/layout/Footer.jsx'
import ProductListing from './components/product/ProductListing.jsx'
import Admin from './components/admin/Admin.jsx'
import Login from './components/auth/Login.jsx'
import Registration from './components/auth/Registration.jsx'
import Profile from './components/auth/Profile.jsx'
import Logout from './components/auth/Logout.jsx'
import { AuthProvider } from './components/auth/AuthProvider.jsx'
import RequireAuth from './components/auth/RequireAuth.jsx'

function App() {

  return (
    <AuthProvider>
    <main>
      <Router>
        <NavBar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/edit-product/:productId" element={<EditProduct/>}/>
          <Route path="/existing-products" element={<ExistingProduct/>}/>
          <Route path="/add-product" element={<AddProduct/>}/>
          <Route path="/browse-all-products" element={<ProductListing/>}/>
          <Route path="/admin" element={<Admin/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Registration/>}/>
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/logout" element={<Logout/>}/>       
        </Routes>
      </Router>
      <Footer/>
    </main>
     
    </AuthProvider>
  )
}

export default App
