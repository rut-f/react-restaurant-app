import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { userSlice } from './redux/slices/userSlice';
import { productSlice } from './redux/slices/productSlice';
import { cartSlice } from './redux/slices/cartSlice';
import 'bootstrap/dist/css/bootstrap.min.css';
import { reviewSlice } from './redux/slices/reviewSlice';
import { messageSlice } from './redux/slices/messageSlice';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

const myStore = configureStore({
  reducer: {
    user: userSlice.reducer,
    product: productSlice.reducer,
    cart: cartSlice.reducer,
    message: messageSlice.reducer,
    review: reviewSlice.reducer
  }
});

root.render(
  <Provider store={myStore}>
    <BrowserRouter>
      <App></App>
    </BrowserRouter>
  </Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
