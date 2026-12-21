import React from 'react';
import './Home.css';
const categories = [
  { name: 'Wallet', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png' },
  { name: "sweatshirts", image: 'https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png' },
  { name: "Men’s Shoe", image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png' },
  {name: 'Hoodies',image :'https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png'},
  { name: 'Shirts', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png' },
  { name: "Trousers", image:'https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png' },

];
const PopularPro = [
  { name: 'Loafers', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2ba34a5c1cf.png' },
  { name: 'Sunglass', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png' },
  { name: "Fashion Accessories", image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bf0aba0265.png' },
  { name: 'Sandals/Chappal', image: 'https://cdn.cartpe.in/images/category_image_sm/6a2bde26db1b3.png' },
  {name: 'Watches For Man',image :'https://cdn.cartpe.in/images/category_image_sm/6a2bdd46a6c50.png'},
  { name: 'Ladies Watch', image:'https://cdn.cartpe.in/images/category_image_sm/6ab3673ebd41d.jpg' },


];

function Home({ products = [], onNavigate }) {
  return (
    <main className="home-pag">
      <section className="trending-sectio">
        <h1 className='h'>Trending Category</h1>
        <div className="category-grid">
          {categories.map(item => (
            <button className="category-tile" key={item.name} onClick={() => onNavigate('category')}>
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </button>
          ))}
          </div>
          <div className="Popular-grid">
          {PopularPro.map(item => (
            <button className="category-tile" key={item.name} onClick={() => onNavigate('category')}>
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="home-products">
        <div className="section-heading">
          <h2>Popular Products</h2>
          <button onClick={() => onNavigate('shop')}>View all →</button>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map(product => (
            <article className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div>
                <h3>{product.name}</h3>
                <p>₹{Number(product.price).toLocaleString('en-IN')}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}



export default Home;
