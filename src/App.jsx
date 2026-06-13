import {Routes, Route, Link} from "react-router-dom"
import Home from "./components/Home"
import About from "./components/About"
import Contact from "./components/Contact"
import Services from "./components/Services"
import Footer from "./components/Footer"
import Book from "./components/Book"
import Gallery from "./components/Gallery"
import image from "./components/image.png"


function App(){
  return(
  <>
  <nav className="navbar">

  <div className="logo">
   <img src={image} alt="Craft Nest Logo" />
    <h2>Craft Nest</h2>
  </div>

  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/services">Services</Link>
    <Link to="/contact">Contact</Link>
  </div>

 <Link to="/book">
  <button className="nav-btn">
    Book Now
  </button>
</Link>

</nav>
  <Routes>
<Route path="/"element={<Home/>}/>
<Route path="/about"element={<About/>}/>
<Route path="/contact"element={<Contact/>}/>
<Route path="/services"element={<Services/>}/>
<Route path="/book" element={<Book />} />
<Route path="/gallery" element={<Gallery/>} />
  </Routes>
  <Footer/>
  </>
  );
}

export default App;