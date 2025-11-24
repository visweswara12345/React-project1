import { memo } from 'react';
import {MenuList} from '../helpers/MenuList'
import MenuItem from '../components/MenuItem';
import '../styles/Menu.css';

const Menu = () => {
  return (
    <div className='menu'>
    <h1 className='menuTitle'>our menu</h1>
    <div className='menuList'>
       {
        MenuList.map((menuItem,key)=>{
        return(
          <div>
           <MenuItem key={key} image={menuItem.image} name={menuItem.name} price={menuItem.price}></MenuItem>
  

          </div>
        )
        })
       }
    </div>
    </div>
  );
};

export default Menu;