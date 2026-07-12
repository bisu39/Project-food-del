import React, { useContext, useEffect } from 'react'
import './verify.css'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Verify = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const params = new URLSearchParams(window.location.search);
    const success = searchParams.get('success') ?? params.get('success');
    const orderId = searchParams.get('orderId') ?? params.get('orderId') ?? window.location.href.split('%20')[2];
    const { url } = useContext(StoreContext);
    const verifyPayment = async () => {
        const response = await axios.post(url + "/api/order/verify",{success,orderId});
        if(response.data.success){
            navigate("/myorders", {
                state: { orderId, fromPayment: true }
            });
        }
        else{
            navigate("/");
        }
    }
useEffect(()=>{
    verifyPayment()
},[])
    return (
        <div className='verify'>
            <div className="spinner"></div>
        </div>
    )
}

export default Verify
