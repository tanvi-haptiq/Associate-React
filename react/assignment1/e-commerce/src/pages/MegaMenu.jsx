import React, { useEffect, useState } from 'react'
 import ProductCard from '../components/ProductCard';
const MegaMenu = () => {
const [product,setproduct]=useState([]);
const Categories = [
  "groceries"
]
    useEffect(()=>{
     const fetchdata = async ()=>{
        try {
            let allproduct =[];
            for (const category of Categories) {
            const res = await fetch(`https://dummyjson.com/products/category/${category}`);
            const data = await res.json();
            // console.log({data});
            allproduct = [...allproduct,...data.products];
        }
        setproduct(allproduct);
        } catch (error) {
            console.log(error);
        }
     }
     fetchdata();
    },[])
  return (
    <div className='containerproductwrap px-4 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-'>
      {product.map((pro,idx)=>(
        <ProductCard key={idx} product={pro}/>
      ))};
    </div>
  )
}
export default MegaMenu
