// import React from 'react';
// import axios from 'axios';

// const ProductCard = ({ product }) => {
  
//     const handleCheckout = async()=>{
//       try{
//         const data=await axios.post("http://localhost:5000/create-checkout-session",{
//           product,
//           });
//           useWindowScroll.location.href=data.url;
//       }catch (error){
//         console.log(error)
//       }
      
//     }
//     return (
//     <div className="bg-white rounded-2xl shadow-lg p-6 w-80 transition hover:scale-105">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-64 h-64 object-cover rounded-xl mx-auto"
//       />
//       <h2 className="text-xl font-semibold mt-4 text-center">{product.name}</h2>
//       <p className="text-gray-600 text-center">Rs. {product.price}</p>

//       <button onClick={handleCheckout}className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-800 transition">
//         Buy Now
//       </button>
//     </div>
//   );
// };

// export default ProductCard;

import React from "react";
import axios from "axios";

const ProductCard = ({ product }) => {
  const handleCheckout = async () => {
    try {
      const response = await axios.post("http://localhost:5000/create-checkout-session", {
        product,
      });
      // Redirect to Stripe Checkout
      window.location.href = response.data.url;
    } catch (error) {
      console.error("Checkout Error:", error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-80 transition hover:scale-105">
      <img
        src={product.image}
        alt={product.name}
        className="w-64 h-64 object-cover rounded-xl mx-auto"
      />
      <h2 className="text-xl font-semibold mt-4 text-center">{product.name}</h2>
      <p className="text-gray-600 text-center">Rs. {product.price}</p>

      <button
        onClick={handleCheckout}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-800 transition"
      >
        Buy Now
      </button>
    </div>
  );
};

export default ProductCard;

