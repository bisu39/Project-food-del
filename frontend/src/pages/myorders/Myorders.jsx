import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import './myorders.css'
import { useLocation } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const Myorders = () => {
    const { url, token } = useContext(StoreContext)
    const location = useLocation()
    const [currentOrder, setCurrentOrder] = useState(null);
    const [orders, setOrders] = useState([]);
    const cameFromPayment = Boolean(location.state?.fromPayment || location.state?.orderId);

    const fetchOrders = async () => {
        if (!token) return

        const response = await axios.get(url + '/api/order/user-orders', { headers: { token } })
        const fetchedOrders = response.data.data || []
        setOrders(fetchedOrders);

        if (response.data.success) {
            if (cameFromPayment) {
                const orderIdFromState = location.state?.orderId
                const matchedOrder = fetchedOrders.find((order) => order._id === orderIdFromState)
                setCurrentOrder(matchedOrder || fetchedOrders[0] || null)
                setOrders([])
            } else {
                setCurrentOrder(null)
            }
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [token, cameFromPayment])

    return (
        <div className='myOrders'>
            <h2>{cameFromPayment ? 'Your Recent Order' : 'Your Orders'}</h2>

            {cameFromPayment && currentOrder ? (
                <div style={{ border: '1px solid #ccc', padding: '10px' }}>
                    <p><strong>Products:</strong> {currentOrder.items?.map((item, index) => (
                        <span key={`${item._id || item.name}-${index}`}>
                            {item.name}{index < (currentOrder.items?.length || 0) - 1 ? ', ' : ''}
                        </span>
                    ))}</p>
                    <p><strong>Amount:</strong> ${currentOrder.amount}</p>
                    <p><strong>Status:</strong> {currentOrder.status}</p>
                    <p><strong>Payment:</strong> {currentOrder.payment ? 'Paid' : 'Pending'}</p>
                    <p><strong>Address:</strong> {currentOrder.address?.street || 'N/A'}</p>
                </div>
            ) : !cameFromPayment && orders.length > 0 ? (
                <ul className='myOrders-all'>
                    {orders.map((order) => (
                        <li key={order._id}>
                            <p><strong>Products:</strong> {order.items?.map((item, index) => (
                                <span key={`${item._id || item.name}-${index}`}>
                                    {item.name}{index < (order.items?.length || 0) - 1 ? ', ' : ''}
                                </span>
                            ))}</p>
                            <p><strong>Amount:</strong> ${order.amount}</p>
                            <p><strong>Status:</strong> {order.status}</p>
                            <button onClick={fetchOrders}>Track Order</button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No order found.</p>
            )}
        </div>
    )
}

export default Myorders;
