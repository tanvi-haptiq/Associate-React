import React from 'react';
import { Link } from 'react-router-dom';
import { AddCart } from '../redux/CartSystem';
import { useDispatch } from 'react-redux';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-200 flex flex-col">
      <div className="h-96 overflow-hidden flex items-center justify-center bg-gray-100">
        <img
          src={product.images && product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col justify-between flex-1">
        <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
        <p className="text-green-600 font-bold mb-1">${product.price.toFixed(2)}</p>
        <p className="text-gray-600 text-sm mb-2 line-clamp-3">{product.description}</p>
        <div className="text-amber-500 text-sm mb-4">
          ⭐ {product.rating}
        </div>
        <ul className="mt-auto">
          <li>
            {/* <Link
              to=""
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium text-center" 
              onClick={()=> dispatch(AddCart(product))}>
              Add to Cart
            </Link> */}

            <button className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium text-center"   onClick={()=>dispatch(AddCart(product))}>Add to cart</button> 
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProductCard
