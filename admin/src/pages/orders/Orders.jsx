import React from 'react'
import './orders.css'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import axios from 'axios'
import { assets } from '../../assets/admin_assets/assets'

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const fetchAllOrders = async () => {
    const response = await axios.get(url + "/api/order/list");
    if (response.data.success) {
      setOrders(response.data.data);
    } else {
      toast.error("error");
    }
  }
  const statusHandler = async (event,orderId) => {
    const response = await axios.post(url + "/api/order/status" , { status: event.target.value,orderId });
    if(response.data.success){
      await fetchAllOrders()
    }
  }
  useEffect(() => { fetchAllOrders() }, [])
  return (
    <div className='order add'>
      <h3>Orders Page</h3>
      <div className="order-list">
        {orders.map((order, index) => (
          <div className="order-item" key={index}>
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className="order-item-food">
                {(order.items || []).map((item, itemIndex) => {

                  if (index === order.items.length - 1) {
                    return item.name + "x" + item.quantity
                  } else {
                    return item.name + "x" + item.quantity + ","
                  }
                })}
                <p className="order-item-name">{order.address.firstName+" "+order.address.lastName}</p>
              </p>
              <div className="order-item-address">
                <p>{order.address.street }, {order.address.city }, {order.address.state }, {order.address.country},{order.address.zip} <br />{order.address.phone}</p>
              </div>
              <p>Item:{order.items.length}</p>
              <p className="order-item-price">₹{order.amount}</p>
                <select name="" id="" onChange={(event)=>statusHandler(event,order._id)} value={order.status}>
                  <option value="Food processing">Food processing</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
