import React, { useContext } from 'react'
import './foodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../foodItem/FoodItem';

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  return (
    <div className='foodDisplay' id='foodDisplay'>
      <h2>Top dishes near you</h2>
      <div className='foodDisplaylist'>
        {food_list.map((item, index) => {
          {
            if (category === "ALL" || category === item.category) {
              return (
                <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} />
              )
            }
          }
        })}
      </div>
    </div>
  )
}

export default FoodDisplay
