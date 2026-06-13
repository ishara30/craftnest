import React from "react";


const Gallery = () => {
  return (
    <div className="gallery-page">

      <div className="gallery-hero">
        <h1>Our Creative Gallery</h1>

        <p>
          Explore beautiful handmade creations crafted in our workshops.
          Every piece reflects creativity, imagination, and joy.
        </p>
      </div>

      <div className="gallery-grid">

        <div className="gallery-card">
          <img src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800" alt="" />
          <div className="overlay">
            <h3>Pottery & Clay</h3>
          </div>
        </div>

        <div className="gallery-card">
          <img src="https://phuljhadi.com/cdn/shop/files/2_f38a2287-03b8-4705-b2e9-6978c7811676.jpg?v=1760176422&width=360ttps://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800" alt="" />
          <div className="overlay">
            <h3>Jewelry Making</h3>
          </div>
        </div>

        <div className="gallery-card">
          <img src="https://khirki.in/cdn/shop/files/Artboard1_8be2aabe-8bfd-4f8a-a1de-58f87c56cfe0.jpg?v=1742194600&width=1300https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800" alt="" />
          <div className="overlay">
            <h3>Painting & Art</h3>
          </div>
        </div>

        <div className="gallery-card">
          <img src="https://i.pinimg.com/736x/ae/c9/bd/aec9bd8e8d27be3dc1f8721cd95f1ded.jpg" alt="" />
          <div className="overlay">
            <h3>Fabric Crafts</h3>
          </div>
        </div>

        <div className="gallery-card">
          <img src="https://artsshala.com/cdn/shop/files/Paper_Craft_Course_in_Delhi.jpg?v=1751024166" alt="" />
          <div className="overlay">
            <h3>Paper Crafts</h3>
          </div>
        </div>

        <div className="gallery-card">
          <img src="https://livesimply.me/wp-content/uploads/2023/09/homemade-candles-.jpeg" alt="" />
          <div className="overlay">
            <h3>Candle Making </h3>
          </div>
        </div>

      </div>

      <div className="gallery-bottom">
        <h2>Create Your Own Masterpiece</h2>

        <p>
          Join our workshops and turn your imagination into something
          beautiful and handmade.
        </p>

        <button>Book Now</button>
      </div>

    </div>
  );
};

export default Gallery;