import React, { useContext } from 'react'
import './cart.css'
import { StoreContext } from '../../context/StoreContext';
import { useNavigate } from "react-router-dom";
const Cart = () => {
  const { cartItems, food_list, removeFormCart, getTotalCartAmount, url } = useContext(StoreContext);
  const navigate = useNavigate();
  const deliveryCharge = getTotalCartAmount() > 0 ? 2 : 0;
  return (
    <div className='cart'>
      <div className="cartItems">
        <div className="cartItemsTitle">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={index}>
                <div className="cartItemsTitle cartItemItems">
                  <img src={url + "/image/" + item.image} alt="img" />
                  <p>{item.name}</p>
                  <p>$ {item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>$ {item.price * cartItems[item._id]}</p>
                  <p onClick={() => { removeFormCart(item._id) }} className='cross'>x</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cartBottom">
        <div className="cartTotal">
          <h2>Cart Total</h2>
          <div>
            <div className="cartTotalDetails">
              <p>Subtotal</p>
              <p>$ {getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartTotalDetails">
              <p>Delivery Fee</p>
              <p>$ {deliveryCharge}</p>
            </div>
            <hr />
            <div className="cartTotalDetails">
              <b>Total</b>
              <b>$ {getTotalCartAmount() + deliveryCharge}</b>
            </div>
          </div>
          <button onClick={() => navigate("/order")}>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cartPromocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className="cartPromocodeInput">
              <input type="text" name="" id="" placeholder='Promo code' />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
