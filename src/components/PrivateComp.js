import React, { useState, useEffect } from 'react';

import Navbar from './common/Navbar'; // Import your Navbar component
import Footer from './common/Footer';
import NavbarFMobile from './common/NavbarFMobile';
import { useLocation } from 'react-router-dom';
const PrivateComp = ({ children }) => {
    
const location=useLocation();

    const [showNavBar, setShowNavBar] = useState(true);

    useEffect(() => {
        setShowNavBar( location.pathname !== '/downloadpage');
    }, [location]);

    return (
        <div>
            {showNavBar && <div><Navbar className="" /> <NavbarFMobile className=" "/></div>} {/* Render Navbar only when showNavBar is true */}
            {children}
            {showNavBar && <Footer />} {/* Render Footer only when showNavBar is true */}
        </div>
    );
};

export default PrivateComp;
