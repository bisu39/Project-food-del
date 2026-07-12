import React from 'react'
import './exploreMenu.css'
import { menu_list } from '../../assets/frontend_assets/assets.js'
const ExploreMenu = ({ category, setCategory }) => {
    return (
        <div className='exploreMenu' id='exploreMenu'>
            <h1>Explore our menu</h1>
            <p className='exploreMenuText'>Choose from diverse menu featuring a delecatable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings and elevate your dinging experience, one delicious meal at a time.</p>
            <div className='exploreMenuList'>
                {menu_list.map((elem, indx) => {
                    return (
                        <div onClick={()=>{setCategory(prev=>prev===elem.menu_name?"ALL":elem.menu_name)}} key={indx} className='exploreMenuListItem'>
                            <img src={elem.menu_image} className={category===elem.menu_name?"active":""} alt={elem.menu_name} />
                            <p>{elem.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr />
        </div>
    )
}

export default ExploreMenu
