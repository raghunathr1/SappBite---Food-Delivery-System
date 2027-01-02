import { Route, Routes } from 'react-router-dom';

import Navbar from './components/Navbar';
import OrderDetails from './pages/OrderDetails';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentCancel from './pages/PaymentCancel';

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/my-orders/:orderId" element={<OrderDetails />} />

                <Route
                    path="/payment/success"
                    element={<PaymentSuccess />}
                />

                <Route
                    path="/payment/cancel"
                    element={<PaymentCancel />}
                />
            </Routes>
        </>
    );
}

export default App;
