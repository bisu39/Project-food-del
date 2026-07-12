import React, { useContext, useState } from 'react'
import './placeOrder.css'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios';

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    city: "",
    street: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });
  const placeOrderHandler = async (event) => {
    event.preventDefault();

    if (!token) {
      alert("Please login to continue to payment.");
      return;
    }

    let orderItems = [];
    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        orderItems.push({ ...item, quantity: cartItems[item._id] });
      }
    });

    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2
    };

    let response = await axios.post(url + "/api/order/place", orderData, { headers: { token } });
    if (response.data.success) {
      const { session_url } = response.data;
      window.location.replace(session_url);
    } else {
      alert(response.data.message || "Error while payment.");
    }
  };
  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  }
  const deliveryCharge = getTotalCartAmount() > 0 ? 2 : 0;
  return (
    <div>
      <form className="placeOrder">
        <div className="placeOrderLeft">
          <p className="title">Delivery Information</p>
          <div className="multiFields">
            <input type="text" name="firstName" onChange={onChangeHandler} value={data.firstName} id="" placeholder='First name' required />
            <input type="text" name="lastName" onChange={onChangeHandler} value={data.lastName} id="" placeholder='Last name' required />
          </div>
          <input type="email" name="email" onChange={onChangeHandler} value={data.email} id="" placeholder='Email address' required />
          <input type="text" name="street" onChange={onChangeHandler} value={data.street} id="" placeholder='street' />
          <div className="multiFields">
            <input type="text" name="city" onChange={onChangeHandler} value={data.city} id="" placeholder='City' required />
            <input type="text" name="state" onChange={onChangeHandler} value={data.state} id="" placeholder='State' required />
          </div>
          <div className="multiFields">
            <input type="text" name="zipcode" onChange={onChangeHandler} value={data.zipcode} id="" placeholder='Zip code' required />
            <input type="text" name="country" onChange={onChangeHandler} value={data.country} id="" placeholder='Country' required />
          </div>
          <input type="number" name="phone" onChange={onChangeHandler} value={data.phone} id="" placeholder='Phone' required />
        </div>
        <div className="placeOrderRight">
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
            <button type="submit" onClick={placeOrderHandler}>
              PROCEED TO PAYMENT
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default PlaceOrder
