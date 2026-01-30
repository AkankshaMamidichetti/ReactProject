



import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menu_icon from '../../assets/menu-icon.png';

import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section) => {
    setMobileMenu(false);
    navigate('/', { state: { scrollTo: section } });
  };

  const NavItem = ({ section, label, isButton }) => (
    <li>
      {isHome ? (
        <ScrollLink
          to={section}
          smooth
          offset={-200}
          duration={500}
          onClick={() => setMobileMenu(false)}
        >
          {label}
        </ScrollLink>
      ) : (
        <a
          href="/#"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate(section);
          }}
        >
          {label}
        </a>
      )}
    </li>
  );

  return (
    <nav className={`navbar-custom ${sticky ? 'dark-nav' : ''}`}>
      <div className="nav-inner container">

        {/* LOGO */}
        <RouterLink to="/" onClick={() => setMobileMenu(false)}>
          <img src={logo} alt="Logo" className="logo" />
        </RouterLink>

        <ul className={`nav-menu ${mobileMenu ? 'show-menu' : ''}`}>
      


            <li>
              {isHome ? (
              <ScrollLink
                to="home"
                smooth
                offset={-200}
                 className="nav-link"
                onClick={() => setMobileMenu(false)}
              >
                Home
              </ScrollLink>
            ) : (
              <a
                href="/#"
                
                onClick={(a) => {
                  a.preventDefault();
                  handleNavigate('home');
                }} style={{color:'#fff',textDecoration: 'none'}}
              >
                Home
              </a>
            )}
            </li>
            <li>
              {isHome ? (
              <ScrollLink
                to="program"
                smooth
                offset={-200}
                 className="nav-link"
                onClick={() => setMobileMenu(false)}
              >
                Programs
              </ScrollLink>
            ) : (
              <a
                href="/#"
                
                onClick={(a) => {
                  a.preventDefault();
                  handleNavigate('programs');
                }} style={{color:'#fff',textDecoration: 'none'}}
              >
                Programs
              </a>
            )}
            </li>


            <li>
              {isHome ? (
              <ScrollLink
                to="about"
                smooth
                offset={-200}
                 className="nav-link"
                onClick={() => setMobileMenu(false)}
              >
              About us
              </ScrollLink>
            ) : (
              <a
                href="/#"
                
                onClick={(a) => {
                  a.preventDefault();
                  handleNavigate('about');
                }} style={{color:'#fff',textDecoration: 'none'}}
              >
                
              About us
              </a>
            )}
            </li>




            <li>
              {isHome ? (
              <ScrollLink
                to="campus"
                smooth
                offset={-200}
                 className="nav-link"
                onClick={() => setMobileMenu(false)}
              >
              Campus
              </ScrollLink>
            ) : (
              <a
                href="/#"
                
                onClick={(a) => {
                  a.preventDefault();
                  handleNavigate('campus');
                }} style={{color:'#fff',textDecoration: 'none'}}
              >
                
              Campus
              </a>
            )}
            </li>
            <li>
              {isHome ? (
              <ScrollLink
                to="testimonial"
                smooth
                offset={-200}
                 className="nav-link"
                onClick={() => setMobileMenu(false)}
              >
              Testimonial
              </ScrollLink>
            ) : (
              <a
                href="/#"
                
                onClick={(a) => {
                  a.preventDefault();
                  handleNavigate('testimonial');
                }} style={{color:'#fff',textDecoration: 'none'}}
              >
                
              Testimonial
              </a>
            )}
            </li>
          
          
          <li style={{cursor:'pointer'}} onClick={() => navigate("/student-login")}>
  Student Login
</li>


        

          <li>
            {isHome ? (
              <ScrollLink
                to="contact"
                smooth
                offset={-200}
                className="btnn "
                onClick={() => setMobileMenu(false)}
              >
                Contact Us
              </ScrollLink>
            ) : (
              <a
                href="/#"
                className="btnn"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('contact');
                }} style={{color:'black',textDecoration: 'none'}}
              >
                Contact Us
              </a>
            )}
          </li>
        </ul>

        <img
          src={menu_icon}
          alt="Menu"
          className="menu-icon"
          onClick={() => setMobileMenu(!mobileMenu)}
        />
      </div>
    </nav>
  );
};

export default Navbar;
