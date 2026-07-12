import React, { useContext, useEffect, useState } from 'react'
import './add.css'
import { assets } from '../../assets/admin_assets/assets'
import cors from 'cors';
import axios from 'axios'
import { toast } from 'react-toastify';
import { StroeDataContext } from '../../context/StoreContex.jsx';


const Add = () => {
    const [image, setImage] = useState(false);
    const {url}= useContext(StroeDataContext);
    const [data, setData] = useState({
        name: "",
        description: "",
        price: "",
        category: ""
    });
    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    }
    async function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData();
        formData.append("image", image);
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("price", Number(data.price));
        formData.append("category", data.category);
        const response = await axios.post(`${url}/api/food/add`, formData);
        if (response.data.success) {
            setData({
                name: "",
                description: "",
                price: "",
                category: ""
            })
            setImage(false)
            toast.success(response.data.message, {
                position: "bottom-left",
                autoClose: 5000,
            });
        } else {
            toast.error(response.data.message, {
                position: "bottom-left",
                autoClose: 5000,
            });
        }
    }

    return (
        <div className='add'>
            <form className='flex-col' onSubmit={handleSubmit}>
                <div className="add-img-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor="image">
                        <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="" />
                    </label>
                    <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden required />
                </div>
                <div className="add-product-name flex-col">
                    <p>Product Name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name="name" id="name" placeholder='Type here' />
                </div>
                <div className="add-product-description flex-col">
                    <p>Product Description</p>
                    <textarea onChange={onChangeHandler} value={data.description} type="text" name="description" id="description" rows='6' placeholder='Describe it here'></textarea>
                </div>
                <div className="add-category-price">
                    <div className="add-category flex-col">
                        <p>Product category</p>
                        <select onChange={onChangeHandler} name="category" defaultValue="">
                            <option value="" >Select an option</option>
                            <option value="salad">Salad</option>
                            <option value="rolls">Rolls</option>
                            <option value="deserts">Deserts</option>
                            <option value="sandwich">Sandwich</option>
                            <option value="cake">Cake</option>
                            <option value="pure veg">Pure Veg</option>
                            <option value="pasta">Pasta</option>
                            <option value="noodles">Noodles</option>
                        </select>
                    </div>
                    <div className="add-price flex-col">
                        <p>Product price</p>
                        <input onChange={onChangeHandler} value={data.price} type="number" name="price" id="price" placeholder='$20' />
                    </div>
                </div>
                <button className='add-btn' type='submit'>ADD</button>
            </form>
        </div>
    )
}

export default Add
