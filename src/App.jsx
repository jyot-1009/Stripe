import React from 'react';
import {Route, Routes} from 'react-router-dom';
import ProductCard from './components/ProductCard';

const App = () => {

  const products=[
    {
      name:"React T-shirt",
      image: "https://via.placeholder.com/300*300.png?text=React+T-shirt",
      price: 20,
    },
    {
      name:"Node-js Hoodie",
      image: "https//via.placeholder.com/300*300.png?text=Node.js+Hoodie",
      price:35,
    },
    {
      name:"Fullstack Mug",
      image:"https://via.placeholder.com/300*300.png?text=fullstack+Mug",
      price:15,
    },
  ]
  return (
    <Routes>
      <Route path='/' element={
        <div className='min-h-screen bg-gray-200 flex flex-col items-center py-10'>
        <h1 className='text-4xl font-bold text-gray-800 mb-10'>Stripe Store</h1>
        <div className="grid grid-cols-3 gap-8">
          {
            products.map((product,index)=>(
              <ProductCard key={index} product={product}/>
            ))
          }
        </div>
        </div>
      }/>
    </Routes>
  )
}

export default App