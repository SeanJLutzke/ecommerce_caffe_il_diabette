import { useState } from 'react';
import ProductList from './ProductList.jsx';
 
// Generate a single menu item card component by taking a single item from ProductList when a user clicks on the picture


const ProductItem = ({item, onClose}) => {
    return (
        <div className='menu-item-card' onClick={onClose} style={{ cursor: 'pointer'}}>
            <img src={item.image} style={{width: '550px', height: '550px', borderRadius: '50px'}} alt={item.name}/>
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <p>{item.nutrition}</p>
            <p>{item.description}</p>
        </div>
    );    
}

export default ProductItem;