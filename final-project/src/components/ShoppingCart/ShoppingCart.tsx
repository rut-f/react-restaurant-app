import React, { FC, useEffect, useState } from 'react';
import './ShoppingCart.scss';
import { ProductModel } from '../../models/ProductModel';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, removeFromCart } from '../../redux/slices/cartSlice';
import { setMessage } from '../../redux/slices/messageSlice';
import { UpdateProductPurchaseCount } from '../../services/ProductService';
import { updateProductPurchaseCount } from '../../redux/slices/productSlice';

interface ShoppingCartProps { }

const ShoppingCart: FC<ShoppingCartProps> = () => {
  const dispatch = useDispatch();
  const cartItems: ProductModel[] = useSelector((state: any) => state.cart.cartDetails);
  const totalAmount: number = useSelector((state: any) => state.cart.totalAmount);

  const handleRemoveFromCart = (product: ProductModel) => {
    dispatch(removeFromCart(product));
    dispatch(setMessage({ type: 'success', text: 'המנה הוסרה מהזמנתך' }));
  };

  const handleOrderCompletion = async () => {
    if (cartItems.length > 0) {
      try {
        for (const product of cartItems) {
          await UpdateProductPurchaseCount(product);
          dispatch(updateProductPurchaseCount(product.id));
        }
        dispatch(setMessage({ type: 'success', text: 'קיבלנו את ההזמנה שלך, היא תגיע אליך בתוך 30 דקות. אנא הישאר זמין' }));
        dispatch(clearCart());
      } catch (error) {
        console.error("שגיאה בעדכון כמות הקניות:", error);
        dispatch(setMessage({ type: 'error', text: 'אירעה שגיאה בעדכון המוצרים' }));
      }
    }
  };

  return (
    <div className="ShoppingCart">
      <h2 className="cart-title">ההזמנה שלך</h2>

      <div className="product-list-container">
        {cartItems.map(product => (
          <div className="cart-item" key={product.id}>
            <img src={product.image} alt={product.name} className="cart-item-image" />
            <div className="cart-item-details">
              <h3>{product.name}</h3>
              <p>{product.price} ₪</p>
              <button onClick={() => handleRemoveFromCart(product)}>מחיקה מהסל</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total-container">
        <p className="cart-total-label">סכום כולל:</p>
        <p className="cart-total-value">{totalAmount} ₪</p><br></br>
        <button onClick={handleOrderCompletion}>סיום הזמנה</button>
      </div>
    </div>

  );
};

export default ShoppingCart;