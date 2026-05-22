import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logoImg from "../assets/Logo.png";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = ["Home", "Services", "About"];

  const handleNavClick = (item) => {
    if (item === "Home") {
      navigate("/");
      window.scrollTo(0, 0);
    } else if (item === "Services") {
      navigate("/features");
    } else if (item === "About") {
      // Add About navigation if needed
      navigate("/");
    }
  };

  return (
    <>
      <motion.nav
        className="navbar"
      >
        {/* LEFT LOGO */}
        <div className="nav-left" onClick={() => navigate("/")}>
          <img src={logoImg} alt="logo" />
          <span>INFIVARA</span>
        </div>

        {/* CENTER TABS */}
        <div className="nav-center">
          {navItems.map((item, i) => (
            <button key={i} onClick={() => handleNavClick(item)}>{item}</button>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">
          <button className="call-btn">
            ☎ Book A Call
          </button>

          <div
            className="menu-icon"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </div>
        </div>
      </motion.nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
          >
            <div className="mobile-header">
              <div className="nav-left">
                <img src={logoImg} alt="logo" />
                <span>INFIVARA</span>
              </div>
              <button onClick={() => setMenuOpen(false)}>✕</button>
            </div>

            <div className="mobile-links">
              {["Home", "Services", "About", "Contact"].map((item) => (
                <a key={item}>{item}</a>
              ))}
            </div>

            <button className="mobile-call">
              📞 Book A Call
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}