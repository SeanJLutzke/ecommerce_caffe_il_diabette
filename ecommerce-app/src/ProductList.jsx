import AppComponent from './AppComponent';
import { useState, useEffect } from 'react';
 
//declare function
const ProductList = ({clickSingleItem}) => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        setItems(AppComponent)
    })
// map through and return all items
    return (
        <div className='product-list' >
            {
                items.map((item) => (
                    //click to pass it to ProductItem
                    <div key={item.id}   className='product-item' onClick={() => clickSingleItem(item)}>
                        <img src={item.image} style={{width: '400px', height: '400px', borderRadius: '50px'}} alt={item.name} className='menu-image' />
                        <h3>{item.name}</h3>
                        <p>{item.price}</p>
                        <p>{item.nutrition}</p>
                    </div>
                )

                )
            }
        </div>
    )
};

export default ProductList;
