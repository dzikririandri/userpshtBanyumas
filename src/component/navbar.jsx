import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo2 from "../asset/image/Logo (4) 2.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Mendapatkan path saat ini

  // Fungsi untuk menentukan apakah menu aktif
const isActive = (path) => location.pathname === path ? "text-amber-500 font-semibold" : "text-gray-900";

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto px-8 md:px-16 lg:px-24 flex justify-between items-center h-16">
        
        {/* Logo */}
        <Link to="/">
          <img src={logo2} alt="PSHT Logo" className="h-12 w-auto" />
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex space-x-6">
          <Link to="/beranda" className={`${isActive("/beranda")} px-4 py-2 rounded-md transition-all`}>Beranda</Link>
          <Link to="/berita" className={`${isActive("/berita")} px-4 py-2 rounded-md transition-all`}>Berita</Link>
          <Link to="/lokasilthn" className={`${isActive("/lokasilthn")} px-4 py-2 rounded-md transition-all`}>Lokasi Latihan</Link>
          <Link to="/strukturorg" className={`${isActive("/strukturorg")} px-4 py-2 rounded-md transition-all`}>Struktur Organisasi</Link>
          <Link to="/pendaftaran" className={`${isActive("/pendaftaran")} px-4 py-2 rounded-md transition-all`}>Pendaftaran</Link>
        </div>

        {/* Hamburger Menu (Mobile) */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md absolute top-16 left-0 w-full transition-all">
          <div className="flex flex-col space-y-2 p-4">
            <Link to="/beranda" className={`${isActive("/beranda")} px-4 py-2 rounded-md transition-all`} onClick={() => setIsOpen(false)}>Beranda</Link>
            <Link to="/berita" className={`${isActive("/berita")} px-4 py-2 rounded-md transition-all`} onClick={() => setIsOpen(false)}>Berita</Link>
            <Link to="/lokasilthn" className={`${isActive("/lokasilthn")} px-4 py-2 rounded-md transition-all`} onClick={() => setIsOpen(false)}>Lokasi Latihan</Link>
            <Link to="/strukturorg" className={`${isActive("/strukturorg")} px-4 py-2 rounded-md transition-all`} onClick={() => setIsOpen(false)}>Struktur Organisasi</Link>
            <Link to="/pendaftaran" className={`${isActive("/pendaftaran")} px-4 py-2 rounded-md transition-all`} onClick={() => setIsOpen(false)}>Pendaftaran</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
