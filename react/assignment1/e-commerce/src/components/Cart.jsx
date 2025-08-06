import React from "react";
import { useSelector } from "react-redux";
import {useDispatch} from 'react-redux';
import { AddCart, RemoveCart } from "../redux/CartSystem"
import {DecreaseQuantity} from "../redux/CartSystem"
function Cart() {
  const cartState = useSelector((state) => state.cart);
  const cartItems = cartState.cart;
   const totalPrice = cartItems
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);
const dispatch = useDispatch();
  return (
    <div >
      <h2 className="flex justify-center font-bold text-2xl p-2">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) :
       (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 ">
          {cartItems.map((item, index) => (
            <div key={index} className="flex justify-center">
              <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col w-fit h-full">
                <div className="h-96 w-full overflow-hidden flex items-center justify-center bg-gray-100">
                  <img
                    src={item.images && item.images[0]}
                    alt={item.title}
                    className="object-cover h-full w-full"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow justify-between">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-green-600 font-bold mb-1">${item.price.toFixed(2)}</p>
                  <p className="text-gray-600 text-sm mb-2">{item.description}</p>

                  {/* <div className="product-rating">
                    <span role="img" aria-label="star-rating">
                      :star:
                    </span>{" "}
                    {item.rating}
                  </div> */}

                  <div className="flex items-center text-yellow-500 mb-2">
                    <span role="img" aria-label="star-rating">⭐</span>
                    <span className="ml-1">{item.rating}</span>
                  </div>

                    {/* <div className="AddRemove">
                    <button onClick={() => dispatch(DecreaseQuantity(item.id))}> − </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(AddCart(item))}> + </button>
                    </div> */}
                    

                    <div className="flex items-center gap-2 mb-2">
                        <button
                         className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded"
                            onClick={() => dispatch(DecreaseQuantity(item.id))}>
                            -
                        </button>
                            <span>{item.quantity}</span>
                        <button
                         className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded"
                            onClick={() => dispatch(AddCart(item))}>
                            +
                        </button>
                </div>

                </div>
                {/* <button
                  className="removebtn"
                  onClick={() => dispatch(RemoveCart(item.id))} >
                  Remove
                </button> */}
                <button
                    className="mt-auto px-3 py-2 bg-red-500 hover:bg-red-500 text-white rounded w-full"
                    onClick={() => dispatch(RemoveCart(item.id))}>
                Remove
                </button>

                </div>
              </div>
          ))}
        </div>
      )}
      {/* <h2>Total Items : {cartItems.length}</h2> */}
      <div className="w-full  flex font-bold text-2xl justify-end gap-2 p-2 mb-20">Total Price:  <span> {totalPrice} </span></div>
    </div>
  );
}
export default Cart;