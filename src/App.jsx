// src/App.jsx
import React from "react";
import "./App.css";
import products from "./data/products.js";
import BuyButton from "./BuyButton";
import Navbar from "./Navbar";


function App() {
  return (
    <div>
      <Navbar />
      <div className="top-bar">
 
</div>

     <div className="app"></div>

  
       {/* AC */}
      <h2 id="mall">Ac</h2>
    
      <div className="category">
        {products.Ac.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`AC ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />

          </div>
        ))}
      </div>

      {/* BOOKS */}
       <h2 id="mall">Books</h2>
      <div className="category">
        {products.Books.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Book ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
            
          </div>
        ))}
      </div>

      {/* COMPUTERS */}
       <h2 id="mall">Computers</h2>
      <div className="category">
        {products.Computers.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Computer ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
           
          </div>
        ))}
      </div>

      {/* FRIDGE */}
       <h2 id="mall">Fridge</h2>
      <div className="category">
        {products.fridge.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Fridge ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
          </div>
        ))}
      </div>

      {/* FURNITURE */}
       <h2 id="mall">Furniture</h2>
      <div className="category">
        {products.Furniture.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Furniture ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
          </div>
        ))}
      </div>

      {/* KITCHEN */}
       <h2 id="mall">Kitchen</h2>
      <div className="category">
        {products.Kitchen.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Kitchen ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
           
          </div>
        ))}
      </div>

     

      {/* MEN WEAR */}
       <h2 id="mall">Men Wear</h2>
      <div className="category">
        {products.MenWear.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`MenWear ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
           
          </div>
        ))}
      </div>

      {/* MOBILES */}
       <h2 id="mall">Mobiles</h2>
      <div className="category">
        {products.Mobiles.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Mobile ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
           
          </div>
        ))}
      </div>

      {/* NEW MOBILE */}
       <h2 id="mall">New Mobiles</h2>
      <div className="category">
        {products.NewMobile.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`NewMobile ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
           
          </div>
        ))}
      </div>

      {/* SPEAKERS */}
       <h2 id="mall">Speakers</h2>
      <div className="category">
        {products.speakers.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Speaker ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
            
          </div>
        ))}
      </div>

      {/* TV */}
       <h2 id="mall">Tv</h2>
      <div className="category">
        {products.TV.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`TV ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
      
          </div>
        ))}
      </div>

      {/* WATCH */}
       <h2 id="mall">Watch</h2>
      <div className="category">
        {products.Watch.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Watch ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
            
          </div>
        ))}
      </div>

      {/* WOMAN */}
       <h2 id="mall">Women Wear</h2>
      <div className="category">
        {products.Woman.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={`Woman ${index + 1}`} />
            <p className="price">{item.price}</p>
            <BuyButton />
             
          </div>
        ))}
      </div>

    </div>
    

  );
}

export default App;
