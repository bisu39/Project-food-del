import React, { useContext } from 'react'
import './foodItem.css'
import { assets } from '../../assets/frontend_assets/assets'
import { StoreContext } from '../../context/StoreContext';

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, setCartItems, addToCart, removeFormCart,url } = useContext(StoreContext);
  return (
    <div className='foodItem'>
      <div className="foodItemImageContainer">
        <img src={url+"/image/"+image} alt={name} />
        {!cartItems[id] ? <img src={assets.add_icon_white} alt="Add_icon" onClick={() =>addToCart(id)} className='add' /> :
          <div className="foodItemCounter">
            <img src={assets.remove_icon_red} onClick={() => removeFormCart(id)} alt="remove-icon-red" />
            <p>{cartItems[id]}</p>
            <img src={assets.add_icon_green} onClick={() => addToCart(id)} alt="add-icon-green" />
          </div>
        }
      </div>
      <div className="foodItemInfo">
        <div className="foodItemNameRating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="ratings" />
        </div>
        <p className="foodItemDesc">{description}</p>
        <p className="foodItemPrice">${price}</p>
      </div>
    </div>
  )
}

export default FoodItem
