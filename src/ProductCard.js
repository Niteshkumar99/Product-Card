import React from "react";
import "./ProductCard.css";

function ProductCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="product-img" />

      <h2>{props.name}</h2>
      <p className="price">₹{props.price}</p>

      {/* Conditional Rendering */}
      {props.inStock ? (
        <p className="stock in">In Stock ✅</p>
      ) : (
        <p className="stock out">Out of Stock ❌</p>
      )}

      <button disabled={!props.inStock}>Buy Now</button>
    </div>
  );
}

export default ProductCard;
