import React, { Suspense } from 'react';
import logo from './logo.svg';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar/NavBar';
import ProductList from './components/ProductList/ProductList';
import ShoppingCart from './components/ShoppingCart/ShoppingCart';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Login from './components/Login/Login';
import { Provider } from 'react-redux';
import Home from './components/Home/Home';
import UserDetails from './components/UserDetails/UserDetails';
import MessageToast from './components/MessageToast/MessageToast';

function App() {

  const AddProductLazy = React.lazy(() => import('./components/AddProduct/AddProduct'))

  return (
    <div className="App">
      <MessageToast />
      <Routes>
        <Route path='/' element={<Login></Login>}></Route>
        <Route path='/navBar' element={<NavBar></NavBar>}>
          <Route path='' element={<Home></Home>}></Route>
          <Route path='productList' element={<ProductList></ProductList>}></Route>
          <Route path='userDetails' element={<UserDetails></UserDetails>}></Route>
          <Route path='shoppingCart' element={<ShoppingCart></ShoppingCart>}></Route>
          <Route path='addProduct' element={<Suspense fallback={<div>loading....</div>}><AddProductLazy></AddProductLazy></Suspense>}></Route>
          <Route path='productDetails/:id' element={<ProductDetails ></ProductDetails >}></Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
