import React from 'react'
import { Routes,Route } from 'react-router-dom'
import MainPage from './pages/MainPage'
import Try from './pages/Try'
import ItemList from './pages/ItemList'
import Trycomp from './components/trycomp'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart';
import RegistrationPage from './pages/Register'
import LoginPage from './pages/Login'
import Admin from './pages/Admin'
import EditProductForm from './components/UpdateProduct'
const App = () => {
  return (
    <Routes>
      <Route path='/home' element={<MainPage/>} />
      <Route path='/' element={<MainPage/>} />
      <Route path='/search-result/:item' element={<ItemList/>} />
      <Route path='/product/:id' element={<ProductDetail/>} />
      <Route path='/mycart' element={<Cart/>} />
      <Route path='/try' element={<Try/>} />
      <Route path='/trycomp' element={<Trycomp/>} />
      <Route path='/register' element={<RegistrationPage/>} />
      <Route path='/login' element={<LoginPage/>} />
      <Route path='/admin' element={<Admin/>} />
      <Route path='/product/edit/:id' element={<EditProductForm/>} />
      
    </Routes>
  )
}

export default App