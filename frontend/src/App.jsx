import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
function App() {
  
  return (
    <>
    <Navbar />

    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/menu' element={<Menu />} />
      <Route path='/login' element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path='/profile' element={<Profile />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
      
    </>
  )
}

export default App
