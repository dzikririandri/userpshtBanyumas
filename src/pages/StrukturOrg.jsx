// import React, { use, useEffect } from 'react'
// import Navbar from '../component/navbar'
// import Footer from '../component/Footer'
// import { useState } from 'react'
// import apiServices from '../api/apiService'


// const StrukturOrg = () => {
//      const [openAccordion, setOpenAccordion] = useState(null);
//      const [datastruktur, setDataStruktur] = useState([]);

//     const toggleAccordion = (index) => {
//         setOpenAccordion(openAccordion === index ? null : index);
//     };

//     const accordionData = [
//         {
//             title: "Ketua Cabang",
//             content: "Nama: Bapak Sutrisno\nJabatan: Ketua Cabang PSHT Banyumas\nPeriode: 2023-2028"
//         },
//         {
//             title: "Wakil Ketua",
//             content: "Nama: Bapak Supriyanto\nJabatan: Wakil Ketua PSHT Banyumas\nPeriode: 2023-2028"
//         },
//         {
//             title: "Sekretaris",
//             content: "Nama: Bapak Ahmad\nJabatan: Sekretaris PSHT Banyumas\nPeriode: 2023-2028"
//         },
//         {
//             title: "Bendahara",
//             content: "Nama: Ibu Sumiati\nJabatan: Bendahara PSHT Banyumas\nPeriode: 2023-2028"
//         },
//         {
//             title: "Bidang Organisasi",
//             content: "Koordinator: Bapak Rudi\nAnggota: 5 orang"
//         },
//         {
//             title: "Bidang Kepelatihan",
//             content: "Koordinator: Bapak Joko\nAnggota: 8 orang pelatih bersertifikat"
//         },
//         {
//             title: "Bidang Pembinaan",
//             content: "Koordinator: Bapak Santoso\nAnggota: 6 orang pembina"
//         },
//         {
//             title: "Bidang Humas",
//             content: "Koordinator: Bapak Wahyu\nAnggota: 4 orang"
//         },
//         {
//             title: "Bidang Sarana Prasarana",
//             content: "Koordinator: Bapak Agus\nAnggota: 3 orang"
//         },
//         {
//             title: "Bidang Kerohanian",
//             content: "Koordinator: Bapak Haji Rahman\nAnggota: 4 orang"
//         },
//         {
//             title: "Bidang Kesehatan",
//             content: "Koordinator: dr. Siti\nAnggota: 3 tenaga medis"
//         },
//         {
//             title: "Bidang Kesenian",
//             content: "Koordinator: Bapak Bambang\nAnggota: 5 orang"
//         },
//         {
//             title: "Bidang Pengembangan",
//             content: "Koordinator: Bapak Dedi\nAnggota: 4 orang"
//         },
//         {
//             title: "Bidang Keamanan",
//             content: "Koordinator: Bapak Yanto\nAnggota: 6 orang"
//         },
//         {
//             title: "Bidang Dokumentasi",
//             content: "Koordinator: Bapak Eko\nAnggota: 3 orang"
//         }
//     ];
//     const getDataStruktur = async () => {
//         try {
//             const response = await apiServices.getDataStrukturAll();
//             console.log(response);
//             setDataStruktur(response);
//         } catch (error) {
//             console.log(error);
//         }
//     }
//     useEffect(() => {
//         getDataStruktur();
//     }, []);

//     return(
//         <div className='p-8'>
//             <div className="bg-amber-500 text-black py-2 px-4 rounded-md mb-6">
//           <p>Home / Struktur Organisasi</p>
//         </div>
//             {/* Title and Subtitle */}
//         <h1 className="text-4xl font-semibold mb-4 text-center">Struktur Organisasi</h1>
//         <p className="text-lg text-gray-700 mb-8 text-center w-full max-w-2xl mx-auto">
//           Kami Berdedikasi yang berkomitmen untuk memajukan <br /> PSHT Cabang Kabupaten Banyumas.
//         </p>
// <div className="max-w-3xl mx-auto px-4 mb-12">
//                 {datastruktur.map((item, index) => (
//                     <div key={index} className="mb-2 border rounded-lg">
//                         <button
//                             className="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg flex justify-between items-center"
//                             onClick={() => toggleAccordion(index)}
//                         >
//                             <span className="font-medium">{item.jabatan}</span>
//                             <span className={`transform transition-transform duration-200 ${openAccordion === index ? 'rotate-180' : ''}`}>
//                                 ▼
//                             </span>
//                         </button>
//                         {openAccordion === index && (
//                             <div className="px-4 py-3 bg-white whitespace-pre-line">
//                                 {item.nama}
//                             </div>
//                             )}
//                     </div>
//                 ))}
//             </div>
//         {/* <Footer /> */}
//         </div>

//     )
// }

// export default StrukturOrg

import React from "react";
import strukturImg from "../asset/image/orgstruktur.jpg";

const StrukturOrganisasi = () => {
  return (
    <div className="min-h-screen bg-gray-100 pt-20 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Struktur Organisasi</h1>
        <div className="overflow-x-auto">
          <img
            src={strukturImg}
            alt="Struktur Organisasi PSHT Cabang Banyumas"
            className="w-full max-w-4xl mx-auto rounded shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default StrukturOrganisasi;
