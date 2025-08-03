import logo from './logo.svg';
import './App.css';
import Footer from './component/Footer';
import Navbar from './component/navbar';
import Beranda from './pages/Beranda';
import StrukturOrg from './pages/StrukturOrg';
import Pendaftaran from './pages/Pendaftaran';
import Berita from './pages/Berita';
import LokasiLatihan from './pages/LokasiLthn';
import ContactKami from './pages/ContactKami';
import AdArt from './pages/AdArt';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import DetailBerita from './pages/detailberita';
import TentangKami from './pages/Tentangkami';
import Sejarah from './pages/sejarah';
import Galery from './pages/Galerrykegiatan';
function App() {
  return (
    <Router>
    <div className='pt-16'>
      <Navbar />
      <Routes >
        <Route path="*" element={<Pendaftaran />} />
        <Route path="/" element={<Beranda />} />
        <Route path="/beranda" element={<Beranda />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/lokasilthn" element={<LokasiLatihan />} />
        <Route path="/strukturorg" element={<StrukturOrg />} />
        <Route path="/pendaftaran" element={<Pendaftaran />} />
        <Route path="/berita/:id" element={<DetailBerita />} />
        <Route path="/tentangkami" element={<TentangKami />} />
        <Route path="/sejarah" element={<Sejarah />} />
        <Route path="/galerykegiatan" element={<Galery />} />
        <Route path="/adart" element={<AdArt />} />
        <Route path='/contactkami' element={<ContactKami />} />
      </Routes>
    
      <Footer />
    </div>

    </Router>
  );
}

export default App;


// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Sidebar from './admin/componentadmin/sidebar';
// import Dashboard from './admin/pages/dashboard';
// import Header from './admin/componentadmin/header';
// import Layoutadmin from './admin/componentadmin/layoutadmin';
// import Berita from './admin/pages/berita';

// function App() {
//   return (
//     <Router>
//       <Berita/>
//     </Router>
//   );
// }
// export default App


// import React from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Sidebar from './admin/componentadmin/sidebar';
// import Dashboard from './admin/pages/dashboard'
// import LokasiLatihan from './admin/pages/lokasilatihan';
// import Berita from './admin/pages/berita';
// import StrukturOrganisasi from './admin/pages/strukturorganisasi';
// import Pendaftar from './admin/pages/pendaftar';

// function App() {
//   return (
//     <Router>
//       <div className="flex">
//         {/* Sidebar */}
//         {/* <Sidebar /> */}
        
//         {/* Main Content */}
//         <div className="flex-1">
//           <Routes>
//             <Route path="/dashboard" element={< Dashboard/>} />
//             <Route path="/lokasilatihan" element={<LokasiLatihan />} />
//             <Route path="/berita" element={<Berita />} />
//             <Route path="/strukturorganisasi" element={<StrukturOrganisasi />} />
//             <Route path="/pendaftar" element={<Pendaftar />} />
//           </Routes>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;
