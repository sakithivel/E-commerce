import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Shop.css';

const Shop = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8000/products")
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <div className="shop-container">
            <h2>All Products</h2>

            <div className="product-grid">
                {products.map((item) => (
                    <div className="product-card" key={item._id}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p className="cat-text">{item.category}</p>
                        <div className="price-row">
                            <span className="discount">₹{item.discountedPrice}</span>
                            <span className="original">₹{item.price}</span>
                            <span className="offer">{item.offerPercentage}% OFF</span>
                        </div>
                        <p className="rating">⭐ {item.ratings} ({item.ratingUsers})</p>
                        <button>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Shop;