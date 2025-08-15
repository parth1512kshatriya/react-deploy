import { useEffect, useState } from "react";
import './App.css';

function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(response => response.json())
            .then(data => setProducts(data));
    }, []);

    return (
        <div className="main">
            <div className="heading">
                <h1 className="title">Our Products</h1>
            </div>
            <div className="products-grid">
                {products.map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="image-wrapper">
                            <img src={product.image} alt={product.title} className="p-image" />
                        </div>
                        <div className="product-info">
                            <h2 className="product-title">{product.title}</h2>
                            <button className="price-button">${product.price}</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Products;
