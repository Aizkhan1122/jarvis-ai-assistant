import { FaInstagram, FaLinkedin, FaRobot } from "react-icons/fa";
import "../App.css";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="icons">
        <a href="https://syed-azizkhan-portfolio.vercel.app" target="_blank" rel="noopener noreferrer">
          <FaRobot className="icon" />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
          <FaInstagram className="icon" />
        </a>
        <a href="https://www.linkedin.com/in/syedaziz-khan12" target="_blank" rel="noopener noreferrer">
          <FaLinkedin className="icon" />
        </a>
        <p className="footer-text">Built by Aziz khan | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
