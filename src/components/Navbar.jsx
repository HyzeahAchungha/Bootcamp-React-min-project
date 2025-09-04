import React from 'react'
import { Link } from "react-router-dom";
import logo from '../assets/white.svg'
function Navbar() {
  return (
    <nav style={styles.nav}>
      <img src={logo} alt=""  style={styles.logo}/>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>Services</Link>
         <Link to="/about" style={styles.link}>Portfolio</Link>
          <Link to="/about" style={styles.link}>Pricing</Link>
           <Link to="/about" style={styles.link}>Team</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
        
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-around",
    padding: "10px 20px",
    background: "#155cd6",
    color: "#fff",
    position: "sticky",
  top: 0,             
  zIndex: 1000 
    

  },
  logo: { margin: 0 },
  links: { 
    display: "flex",
     gap: "15px" },
  link: { 
    color: "#fff",
     textDecoration: "none",
     padding:'10px 20px',
    fontSize: "28px",   
  fontWeight: 800 

    

 },
};

export default Navbar;
