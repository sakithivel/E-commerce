// import React, { useState } from 'react';
// import axios from 'axios';
// import TextField from '@mui/material/TextField';
// import './AddProduct.css';

// const AddProduct=()=>{
//     const [product,setProduct]=useState({
//         name:"Leather Wallet",
//         category:"Wallet",
//         price:"1000",
//         discountedPrice:"700",
//         offerPercentage:"30",
//         ratings:"4.5",
//         ratingUsers:"50",
//         image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png",
//         description:"Black leather wallet",
//         stock:"10"
//     },
//     {
//         name:"Women's Shoes",
//         category:"Shoe",
//         price:"900",
//         discountedPrice:"850",
//         offerPercentage:"5",
//         ratings:"4",
//         ratingUsers:"45",
//         image:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png",
//         description:"Modern womens shoes",
//         stock:"5"
//     },
//     {
//         name:"Mens's Shoe",
//         category:"shoe",
//         price:"1500",
//         discountedPrice:"1200",
//         offerPercentage:"30",
//         ratings:"5",
//         ratingUsers:"30",
//         image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png", 
//         description:"pullingo shoes",
//         stock:"10"  
//     },
//      {
//         name:"Sunglassess",
//         category:"Glass",
//         price:"500",
//         discountedPrice:"200",
//         offerPercentage:"30",
//         ratings:"3.5",
//         ratingUsers:"30",
//         image:"https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png", 
//         description:"kallakal kannadi",
//         stock:"20"  
//     },
//      {
//         name:"Shorts",
//         category:"Cloths",
//         price:"400",
//         discountedPrice:"300",
//         offerPercentage:"10",
//         ratings:"4.9",
//         ratingUsers:"35",
//         image:"	https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png", 
//         description:"Good cloths shorts",
//         stock:"30"  
//     },
//      {
//         name:"Sweatshirts",
//         category:"Leather",
//         price:"2500",
//         discountedPrice:"2000",
//         offerPercentage:"50",
//         ratings:"4.3",
//         ratingUsers:"50",
//         image:"https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png", 
//         description:"Better fabric cloths",
//         stock:"44"  
//     },
//      {
//         name:"Hoodies",
//         category:"Nylon",
//         price:"3500",
//         discountedPrice:"2800",
//         offerPercentage:"45",
//         ratings:"4",
//         ratingUsers:"30",
//         image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png", 
//         description:"Better for winter season",
//         stock:"20"  
//     },
//       {
//         name:"Trousers",
//         category:"Cotton",
//         price:"1500",
//         discountedPrice:"1000",
//         offerPercentage:"25",
//         ratings:"5",
//         ratingUsers:"15",
//         image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png", 
//         description:"Long lastic for cloths",
//         stock:"70"  
//     },
//      {
//         name:"Watch",
//         category:"watch",
//         price:"2300",
//         discountedPrice:"2000",
//         offerPercentage:"30",
//         ratings:"3.9",
//         ratingUsers:"10",
//         image:"https://cdn.cartpe.in/images/gallery_md/682f0ffe125f0.jpeg", 
//         description:"Better quality for battery",
//         stock:"60"  
//     },
//      {
//         name:"Handbag",
//         category:"bag",
//         price:"5000",
//         discountedPrice:"4000",
//         offerPercentage:"10",
//         ratings:"5",
//         ratingUsers:"90",
//         image:"https://cdn.cartpe.in/images/gallery_md/20531dd3-6346-4d64-b340-b7cba6421502.jpg", 
//         description:"premium look for functions",
//         stock:"55"  
//     },
// );

//     const handleChange=(e)=>{
//         setProduct({...product,[e.target.name]:e.target.value});
//     };

//     const handleSubmit=async()=>{
//         await axios.post("http://localhost:8000/addProduct", product);
//     };

//     return (
//         <div>
//             <div className="textField">
//                 <TextField onChange={handleChange} name="name" value={product.name} label="product Name" />
//                 <TextField onChange={handleChange} name="category" value={product.category} label="Category" />
//                 <TextField onChange={handleChange} name="price" value={product.price} label="price" />
//                 <TextField onChange={handleChange} name="discountedPrice" value={product.discountedPrice} label="DiscountedPrice" />
//                 <TextField onChange={handleChange} name="offerPercentage" value={product.offerPercentage} label="offerPercentage" />
//             </div>

//             <div className="textField">
//                 <TextField onChange={handleChange} name="ratings" value={product.ratings} label="ratings" />
//                 <TextField onChange={handleChange} name="ratingUsers" value={product.ratingUsers} label="ratingUsers" />
//                 <TextField onChange={handleChange} name="image" value={product.image} label="image" />
//                 <TextField onChange={handleChange} name="description" value={product.description} label="description" />
//                 <TextField onChange={handleChange} name="stock" value={product.stock} label="stock" />
//             </div>

//             <button onClick={handleSubmit}>Add Product</button>
//         </div>
//     );
// };

// export default AddProduct


import React, { useState } from 'react';
import axios from 'axios';
import TextField from '@mui/material/TextField';
import './AddProduct.css';

const initialState =( {
        name:"Leather Wallet",
        category:"Wallet",
        price:"1000",
        discountedPrice:"700",
        offerPercentage:"30",
        ratings:"4.5",
        ratingUsers:"50",
        image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png",
        description:"Black leather wallet",
        stock:"10"
    },
    {
        name:"Women's Shoes",
        category:"Shoe",
        price:"900",
        discountedPrice:"850",
        offerPercentage:"5",
        ratings:"4",
        ratingUsers:"45",
        image:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png",
        description:"Modern womens shoes",
        stock:"5"
    },
    {
        name:"Mens's Shoe",
        category:"shoe",
        price:"1500",
        discountedPrice:"1200",
        offerPercentage:"30",
        ratings:"5",
        ratingUsers:"30",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png", 
        description:"pullingo shoes",
        stock:"10"  
    },
     {
        name:"Sunglassess",
        category:"Glass",
        price:"500",
        discountedPrice:"200",
        offerPercentage:"30",
        ratings:"3.5",
        ratingUsers:"30",
        image:"https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png", 
        description:"kallakal kannadi",
        stock:"20"  
    },
     {
        name:"Shorts",
        category:"Cloths",
        price:"400",
        discountedPrice:"300",
        offerPercentage:"10",
        ratings:"4.9",
        ratingUsers:"35",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png", 
        description:"Good cloths shorts",
        stock:"30"  
    },
     {
        name:"Sweatshirts",
        category:"Leather",
        price:"2500",
        discountedPrice:"2000",
        offerPercentage:"50",
        ratings:"4.3",
        ratingUsers:"50",
        image:"https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png", 
        description:"Better fabric cloths",
        stock:"44"  
    },
     {
        name:"Hoodies",
        category:"Nylon",
        price:"3500",
        discountedPrice:"2800",
        offerPercentage:"45",
        ratings:"4",
        ratingUsers:"30",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png", 
        description:"Better for winter season",
        stock:"20"  
    },
      {
        name:"Trousers",
        category:"Cotton",
        price:"1500",
        discountedPrice:"1000",
        offerPercentage:"25",
        ratings:"5",
        ratingUsers:"15",
        image:"	https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png", 
        description:"Long lastic for cloths",
        stock:"70"  
    },
     {
        name:"Watch",
        category:"watch",
        price:"2300",
        discountedPrice:"2000",
        offerPercentage:"30",
        ratings:"3.9",
        ratingUsers:"10",
        image:"https://cdn.cartpe.in/images/gallery_md/682f0ffe125f0.jpeg", 
        description:"Better quality for battery",
        stock:"60"  
    },
     {
        name:"Handbag",
        category:"bag",
        price:"5000",
        discountedPrice:"4000",
        offerPercentage:"10",
        ratings:"5",
        ratingUsers:"90",
        image:"https://cdn.cartpe.in/images/gallery_md/20531dd3-6346-4d64-b340-b7cba6421502.jpg", 
        description:"premium look for functions",
        stock:"55"  
    });

const AddProduct = () => {
    // 1. Initialize state with empty strings instead of leaving useState() empty
    const [product, setProduct] = useState(initialState);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // 2. Convert numeric fields to Numbers to match your Mongoose schema
            const payload = {
                ...product,
                price: Number(product.price) || 0,
                discountedPrice: Number(product.discountedPrice) || 0,
                offerPercentage: Number(product.offerPercentage) || 0,
                ratings: Number(product.ratings) || 0,
                ratingUsers: Number(product.ratingUsers) || 0,
                stock: Number(product.stock) || 0,
            };

            await axios.post("http://localhost:5000/addProduct", payload);
            alert("Product added successfully!");
            setProduct(initialState); // Clears the form after adding
        } catch (err) {
            console.error("Failed to add product:", err);
            alert("Error adding product. Make sure your backend server is running.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="textField">
                <TextField onChange={handleChange} name="name" value={product.name} label="Product Name" required />
                <TextField onChange={handleChange} name="category" value={product.category} label="Category" />
                <TextField onChange={handleChange} name="price" type="number" value={product.price} label="Price" />
                <TextField onChange={handleChange} name="discountedPrice" type="number" value={product.discountedPrice} label="Discounted Price" />
                <TextField onChange={handleChange} name="offerPercentage" type="number" value={product.offerPercentage} label="Offer Percentage" />
            </div>

            <div className="textField">
                <TextField onChange={handleChange} name="ratings" type="number" value={product.ratings} label="Ratings" />
                <TextField onChange={handleChange} name="ratingUsers" type="number" value={product.ratingUsers} label="Rating Users" />
                <TextField onChange={handleChange} name="image" value={product.image} label="Image URL" />
                <TextField onChange={handleChange} name="description" value={product.description} label="Description" />
                <TextField onChange={handleChange} name="stock" type="number" value={product.stock} label="Stock" />
            </div>

            <button type="submit">Add Product</button>
        </form>
    );
};

export default AddProduct;
