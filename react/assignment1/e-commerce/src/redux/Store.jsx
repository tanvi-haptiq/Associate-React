import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../redux/CartSystem';
import authReducer from '../redux/authSlice';
const Store= configureStore({
    reducer:{
        cart:cartReducer,
        auth:authReducer,
}
})
export default Store;
Store.subscribe(() => {
  const state = Store.getState();
  localStorage.setItem('cart', JSON.stringify(state.cart.cart));
});
