import React from 'react';
import logo1 from '../asset/image/Logo1.png';
import { MdOutlineHomeWork } from "react-icons/md";
import { TiPhoneOutline } from "react-icons/ti";
import { useNavigate } from 'react-router-dom'

import { MdOutlineEmail } from "react-icons/md";




const Footer = () => {


  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-1">
        {/* Logo and Map (Kiri) */}
        <div className="flex flex-col place-items-start">
          <img
            src={logo1}
            alt="PSHT Logo"
            className="w-56 h-30 mb-4"
          />
          
          <div className="map-container mb-4 rounded-md">
            <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.4830253394953!2d109.1455657816785!3d-7.411669867567629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6560e491d2f4a1%3A0xc96be15c8064b0b6!2sDalawangi%2C%20Cilongok%2C%20Kec.%20Cilongok%2C%20Kabupaten%20Banyumas%2C%20Jawa%20Tengah!5e0!3m2!1sid!2sid!4v1735300350041!5m2!1sid!2sid"
  style={{ border: '0', width: '80', height: '150px' }}
  allowFullScreen=""
  loading="lazy"
/>
          </div>
        </div>

        {/* Kanan */}
        <div className="col-span-2 grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Berita */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Berita</h2>
            <ul className="space-y-2">
              <li>
               <a href="/berita" className="hover:underline">
                  Berita Terbaru
                </a>
              </li>
              <li>
               <a href="/berita" className="hover:underline">
                  Berita Lainnya
                </a>
              </li>
            </ul>
          </div>

          {/* Pendaftaran */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Pendaftaran</h2>
            <ul className="space-y-2">
              <li>
                <a href="/pendaftaran" className="hover:underline">
                  Daftar Sekarang
                </a>
              </li>
              <li>
                <a href="/lokasilthn" className="hover:underline">
                  Lokasi Latihan
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-4">Tentang Kami</h2>
            <ul className="space-y-2">
              <li>
                <a href="/tentangkami" className="hover:underline">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="/sejarah" className="hover:underline">
                  Sejarah
                </a>
              </li>
              <li>
                <a href="/strukturorg" className="hover:underline">
                  Struktur Kepengurusan
                </a>
              </li>
              <li>
                <a href="/galerykegiatan" className="hover:underline">
                  Galeri Kegiatan
                </a>
              </li>

            </ul>
          </div>

          {/* Alamat */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Alamat</h2>
            <address className="not-italic space-y-2">
              <p className='flex items-center gap-1'><MdOutlineHomeWork/>  Gerumbul Dalawangi Rt01/Rw06</p>
              <p>Cilongok, Kecamatan Cilongok</p>
              <p>Kabupaten Banyumas, 53161</p>
              <p className="flex items-center gap-1">
                <span className="material-icons mr-2"><TiPhoneOutline/></span>
                <a href="tel:082326293174" className="hover:underline">
                  082326293174
                </a>
              </p>
              <p className="flex items-center">
                <span className="material-icons mr-2"><MdOutlineEmail/></span>
                <a href="mailto:banyumaspsht1412@gmail.com" className="hover:underline">
                  banyumaspsht1412@gmail.com
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <p>&copy; 2024 PSHT Cabang Kabupaten Banyumas</p>
      </div>
    </footer>
  );
};

export default Footer;
