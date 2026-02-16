import React from "react";
import ProductCard from "./ProductCard";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      
      <ProductCard 
        name="Wireless Headphones" 
        price={1999} 
        image="https://images.unsplash.com/photo-1518441902117-49f5e6c1d3a7" 
        inStock={true} 
      />

      <ProductCard 
        name="Smart Watch" 
        price={2999} 
        image="https://images.unsplash.com/photo-1511732351139-2f0b79d1a5d7" 
        inStock={false} 
      />

      <ProductCard 
        name="Bluetooth Speaker" 
        price={1499} 
        image="https://images.unsplash.com/photo-1585386959984-a4155224a1ad" 
        inStock={true} 
      />

      <ProductCard 
        name="Laptop Backpack" 
        price={999} 
        image="https://images.unsplash.com/photo-1580910051074-3eb694886505" 
        inStock={true} 
      />

      <ProductCard 
        name="Gaming Mouse" 
        price={799} 
        image="https://images.unsplash.com/photo-1587202372775-a63a26b0fdf4" 
        inStock={false} 
      />

      <ProductCard 
        name="Mechanical Keyboard" 
        price={2499} 
        image="https://images.unsplash.com/photo-1587829741301-dc798b83add3" 
        inStock={true} 
      />

      <ProductCard 
        name="Power Bank" 
        price={1199} 
        image="https://images.unsplash.com/photo-1580894908361-967195033215" 
        inStock={true} 
      />

      <ProductCard 
        name="USB-C Charger" 
        price={599} 
        image="https://images.unsplash.com/photo-1583394838336-acd977736f90" 
        inStock={true} 
      />

      <ProductCard 
        name="Noise Cancelling Earbuds" 
        price={3499} 
        image="https://images.unsplash.com/photo-1580894732444-8ecded7900cd" 
        inStock={false} 
      />

      <ProductCard 
        name="Fitness Band" 
        price={1799} 
        image="https://images.unsplash.com/photo-1575311373937-040b8e1fd5b7" 
        inStock={true} 
      />

    </div>
  );
}

export default App;


