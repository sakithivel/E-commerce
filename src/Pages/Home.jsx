import React from 'react';
import {useNavigate} from 'react-router-dom';
import './Home.css';

const Home=()=>{
    const navigate=useNavigate();

    const categories = [
        {name:"Wallet", image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png" },
        {name:"Women's Shoes", image:"https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png" },
        {name:"Men's Shoes", image:"https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png" },
        {name:"Sunglasses", image:"	https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png" },
        {name:"Shorts", image:"	https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png"},
        {name:"Sweatshirts", image:"https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png"},
        {name:"Hoodies",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png"},
        {name:"Trousers",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png"},
        {name:"Watch",image:"https://cdn.cartpe.in/images/gallery_md/682f0ffe125f0.jpeg"},
        {name:"Handbag",image:"https://cdn.cartpe.in/images/gallery_md/20531dd3-6346-4d64-b340-b7cba6421502.jpg"},
        {name:"andals/Chappal",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bde26db1b3.png"},
        {name:"Loafers Or Formals",image:"https://cdn.cartpe.in/images/category_image_sm/6a2bd9f261f01.png"}

    ];

    return (
        <div className="home">
            <h2>Trending Category</h2>
            <div className="category">
                {categories.map((i) => (
                    <div
                        className="category1"
                        key={i.name}
                        onClick={() => navigate("/shop")}
                    >
                        <img src={i.image} alt={i.name} />
                        <p>{i.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
 
export default Home;