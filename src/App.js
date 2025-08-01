import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home';
import Menu from './components/Menu';
import About from './components/About';
import Booktable from './components/Booktable';
import Layouting from './components/Layouting';
import SignUp from './components/SignUp';
import { ToastContainer } from 'react-toastify';
import LogIn from './components/LogIn';
import Admin from './components/Admin';
import UserTable from './components/UserTable';
import UserView from './components/UserView';
import UserEdit from './components/UserEdit';
import ProductTable from './components/ProductTable';
import ProductView from './components/ProductView';
import ProductEdit from './components/ProductEdit';
import AddNewProduct from './components/AddNewProduct';
import Cart from './components/Cart';
import { CartProvider } from './components/CartProvider';
import CheckOut from './components/CheckOut';
import OrderTable from './components/OrderTable';
import OrderTableForAdmin from './components/OrderTableForAdmin';
// import Header from './components/Header';
// import Layouting from './components/Layouting';

function App() {
  console.log("object")
  return <>
  <CartProvider>
    <Routes>
      
      <Route path='/' element={<Home />}></Route>
      <Route path='/' element={<Layouting />}>
        <Route path='/Menu' element={<Menu />}></Route>
        
        <Route path='/About' element={<About />}></Route>
        <Route path='/Booktable' element={<Booktable />}></Route>
        <Route path ="/SignUp" element={<SignUp/>}></Route>
        <Route path ="/LogIn" element={<LogIn/>}></Route>
        <Route path ="/Admin" element={<Admin/>}></Route>
        <Route path ="/OrderTable" element={<OrderTable/>}></Route>
        <Route path ="/OrderTableForAdmin" element={<OrderTableForAdmin/>}></Route>
        <Route path ="/UserTable" element={<UserTable/>}></Route>
        <Route path ="/UserView/:id" element={<UserView/>}></Route>
        <Route path ="/UserEdit/:id" element={<UserEdit/>}></Route>
        <Route path ="/ProductTable" element={<ProductTable/>}></Route>
        <Route path ="/ProductView/:id" element={<ProductView/>}></Route>
        <Route path ="/ProductEdit/:id" element={<ProductEdit/>}></Route>
        <Route path ="/AddNewProduct" element={<AddNewProduct/>}></Route>
        <Route path ="/Cart" element={<Cart/>}></Route>
        <Route path ="/CheckOut" element={<CheckOut/>}></Route>
      </Route>
    </Routes>
    <ToastContainer/>
    </CartProvider>
    
  </>
}

export default App;
