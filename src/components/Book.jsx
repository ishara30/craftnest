import React from "react";


const Book = () => {
  return (
    <div className="book-page">

      <div className="book-hero">
        <h1>Book Your Workshop</h1>
        <p>
          Choose your favorite activity, select a date and time,
          and reserve your creative experience.
        </p>
      </div>

      <div className="booking-container">

        <form className="booking-form">

          <h2>Workshop Registration</h2>

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <select>
            <option>Select an Activity</option>

            <option>Pottery Wheel Experience</option>
            <option>Hand-building Clay Pots</option>
            <option>Ceramic Painting</option>

            <option>Bead Bracelet Making</option>
            <option>Necklace Making</option>

            <option>Canvas Painting</option>
            <option>Tote Bag Painting</option>
            <option>Mug Painting</option>

            <option>Tie-Dye Workshop</option>
            <option>Embroidery Basics</option>

            <option>Scrapbooking</option>
            <option>Origami</option>

            <option>Candle Making</option>
            <option>Soap Making</option>

            <option>Christmas Ornaments</option>
            <option>Tihar / Diwali Decorations</option>
          </select>

          <input type="date" />

          <select>
            <option>Select Time</option>
            <option>10:00 AM</option>
            <option>12:00 PM</option>
            <option>2:00 PM</option>
            <option>4:00 PM</option>
            <option>6:00 PM</option>
          </select>

          <textarea
            rows="5"
            placeholder="Special Requests (Optional)"
          ></textarea>

          <button>
            Proceed to Payment
          </button>

        </form>

        <div className="booking-info">

          <img
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80"
            alt="Workshop"
          />

          <h3>How Booking Works</h3>

          <p>✓ Choose a workshop activity</p>

          <p>✓ Select your preferred date</p>

          <p>✓ Pick a convenient time slot</p>

          <p>✓ Complete payment securely</p>

          <p>✓ Receive instant confirmation</p>

        </div>

      </div>

    </div>
  );
};

export default Book;