import { useState } from 'react';
import './App.css';
import Title from './Title.jsx';
import ProductList from './ProductList.jsx';
import ProductItem from './ProductItem.jsx';

function RARbackground() {
  return (
    <div className="background">
    </div>
  )
}

function App() {
  const [singleItem, setSingleItem] = useState(null);

  return (
      <div className="OmniContainer">
        <Title/>
        {!singleItem && <ProductList clickSingleItem={setSingleItem}/>}
        {singleItem && <ProductItem item={singleItem} onClose={() => setSingleItem(null)} />}
      
      </div>

  );
}

export default App

//While using react if you hold ctrl and hit spacebar while you’re 
// working with an element it will automatically allow you to 
// import the file path for that element.
