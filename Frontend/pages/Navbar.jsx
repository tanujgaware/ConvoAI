import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import History from "./History"
import "../styles/Navbar.css";

const NavbarCont = ({ user, isAuthenticated, handleLogout, toggleSidebar,setMsgArray,checkHistory,history,handleChat }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false); // auto-close on route change
  }, [location]);
  useEffect(() => {
    isAuthenticated();
  }, []);
   // Update isMobile on window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <=1024);
      if (window.innerWidth >= 1024) setMenuOpen(false); // auto-close if desktop
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };
  return (
    <nav className="navbar navbar-expand-md bg-body-tertiary custom-navbar">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {isMobile && (
          <button className="ham-btn btn btn-outline-secondary" onClick={toggleMenu}>
            <span className="navbar-toggler-icon"></span>
          </button>
        )}

        {/* Logo / Brand */}
        <Link className="navbar-brand" to="/">OpenAI</Link>

        {/* Auth Links */}
        <div className="d-flex align-items-center gap-3">
          <Link className="nav-link" to="/">Home</Link>
          <Link className="nav-link" to="/signup">Signup</Link>
          {user ? (
            <Link onClick={handleLogout} className="nav-link" to="/">Logout</Link>
          ) : (
            <Link className="nav-link" to="/login">Login</Link>
          )}
        </div>
      </div>

      {/* Sidebar Dropdown with History */}
      { isMobile && menuOpen && (
        <div className="hamburger-dropdown">
          <History
            setMsgArray={setMsgArray}
            checkHistory={checkHistory}
            history={history}
            user={user}
            isAuthenticated={isAuthenticated}
            handleChat={handleChat}
          />
        </div>
      )}
      {isMobile && menuOpen && (
  <div className="overlay" onClick={toggleMenu}></div>
)}
    </nav>
  );
};

export default NavbarCont;
