import React from "react";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home">

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>Where Creativity Finds A Home</h1>

          <p>
            Discover pottery, painting, jewelry making, candle crafting,
            textile arts and countless hands-on experiences.
          </p>




          <button onClick={()=> navigate ("/Gallery")}>Explore Gallery</button>
          </div>
        

      </section>

      {/* INTRO */}

      <section className="intro">

        <h2>Create Memories, Not Just Crafts</h2>

        <p>
          Whether you're a beginner or an experienced creator, our studio
          offers inspiring workshops designed to spark imagination and joy.
        </p>

      </section>

      {/* SERVICES */}

      <section className="services">

        <h2>Featured Experiences</h2>

        <div className="service-container">

          <div className="card">
            <img
              src="https://www.pembrokeshire.ac.uk/wp-content/uploads/2024/06/ancient-2179091_1280-1024x682.jpg"
              alt=""
            />
            <h3>Pottery & Clay</h3>
            <p>Shape, sculpt and paint your own creations.</p>
          </div>

          <div className="card">
            <img
              src="https://5.imimg.com/data5/WC/QF/GLADMIN-64984180/jewellery-making-course-500x500.png"
              alt=""
            />
            <h3>Jewelry Making</h3>
            <p>Create bracelets, necklaces and resin accessories.</p>
          </div>

          <div className="card">
            <img
              src="https://cdn.shopify.com/s/files/1/0291/2596/7916/files/art_class_bbe9664a-5e86-415f-9d7e-ced386ef97b3_1024x1024.jpg?v=1691252074"
              alt=""
            />
            <h3>Painting & Art</h3>
            <p>Express yourself through colors and creativity.</p>
          </div>

          <div className="card">
            <img
              src="https://images.saymedia-content.com/.image/c_limit%2Ccs_srgb%2Cq_auto:good%2Cw_564/MjA2OTM3NDUxMTA3NzIyMjkx/24-diy-home-decor-ideas-on-a-budget.webp"
              alt=""
            />
            <h3>Home Décor Crafts</h3>
            <p>Create beautiful handmade pieces for your home.</p>
          </div>

          <div className="card">
            <img
              src="https://preview.redd.it/pipe-cleaner-flowers-ive-made-v0-ifc20kvxjezf1.jpg?width=960&format=pjpg&auto=webp&s=dfbf8c65e5c352b87aecb6449c52487499483d73"
              alt=""
            />
            <h3>Pipe Cleaner Craft</h3>
            <p>Create fun and colorful handmade decorations using soft pipe cleaners. Make flowers, shapes, animals, and creative DIY art pieces.</p>
          </div>

          <div className="card">
            <img
              src="https://willowandsage.com/wp-content/uploads/2024/01/The-Art-of-Candle-Making.jpg"
              alt=""
            />
            <h3>Candle Making</h3>
            <p>Learn the art of crafting beautiful scented and decorative candles. Mix colors, fragrances, and shapes to create calming handmade pieces.</p>
          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="stats">

        <div className="stat-box">
          <h1>25+</h1>
          <p>Creative Workshops</p>
        </div>

        <div className="stat-box">
          <h1>1000+</h1>
          <p>Happy Creators</p>
        </div>

        <div className="stat-box">
          <h1>50+</h1>
          <p>Unique Projects</p>
        </div>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>Ready To Create Something Beautiful?</h2>

        <button>Book Your Experience</button>

      </section>

    </div>
  );
};

export default Home;