import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Shop.css';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Changed port from 8000 to 5000 to match your Express server
        axios.get("http://localhost:5000/products")
            .then((res) => {
                setProducts(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch products:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="shop-container"><p>Loading products...</p></div>;
    }

    return (
        <div className="shop-container">
            <h2>All Products</h2>

            {products.length === 0 ? (
                <p>No products available yet.</p>
            ) : (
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
                            <button type="button">Add to Cart</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Shop;
