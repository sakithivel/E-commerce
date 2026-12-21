import React from 'react'
import './AddProduct.css';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

const AddProduct =()=>{

    const [product,setproduct]=useState(
    {
      name:sessionStorage.getItem("name")||"",
      category:sessionStorage.getItem("category")||"",
      price:sessionStorage.getItem("price")||"",
      disCountedPrice:sessionStorage.getItem("disCountedPrice")||"",
      offerPercentage:sessionStorage.getItem("offerPercentage")||"",
      ratings:sessionStorage.getItem("ratings")||"",
      ratingUsers:sessionStorage.getItem("ratingUsers")||"",
      image:sessionStorage.getItem("image")||"",
      description:sessionStorage.getItem("description")||"",
      stock:sessionStorage.getItem("stock")||""
    }
  )
  const handleChange=(e)=>{
    setproduct(...product,{[e.target.name]:e.target.value})
    sessionStorage.setItem(e.target.name,e.target.value)
  }


    return(
        <>
     
    <div className="textField">
            <TextField label="Product Name"/>
            <TextField label="Category"/>
            <TextField label="Price"/>
            <TextField label="DiscountedPrice"/>
            <TextField label="offerPercentage"/>
    </div>
    <div className="textField2">
            <TextField label="ratings"/>
            <TextField label="ratingUsers"/>
            <TextField label="image"/>
            <TextField label="description"/>
            <TextField label="stock"/><br/>
            <button onClick={handleChange}>Add Product</button>
    </div>
     
        
        </>
    )

}
export default AddProduct;


