  import React, { useState, useEffect } from 'react';
  import Navbar from '../component/navbar';
  import Footer from '../component/Footer';
  import campion from '../asset/image/champions.jpg';
  import ukt from '../asset/image/9.jpg';
  import rakornas from '../asset/image/10.jpg';
  import { useNavigate } from 'react-router-dom';
  import apiServices from '../api/apiService';
import { baseUrlStorage } from '../api/apiConfig'
import { Link } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

  const Berita = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [dataBerita,setDataBerita] = useState([]);
    const [beritaRandom,setBeritaRandom] = useState([]);
    const [beritaTerbaru, setBeritaTerbaru] = useState([]);
    const beritaPerPage = 5;
    const [isLoading, setIsLoading] = useState(true);

    function formatDate(isoString) {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
    const navigate = useNavigate();
    const handleBeritaClick = (beritaId) => {
      navigate(`/berita/${beritaId}`);
    };
  

    // Sample data - replace with your actual data
    const beritaTerpopuler = [
      { id: 1, title: "PSHT Ranting Karanglewas Raih Kemenangan di Kejuaraan Soedirman National Terate IV", image: campion, date: "2024-01-20" },
      { id: 2, title: "Ujian Kenaikan Tingkat (UKT) Sabuk Polos Ke Jambon Berjalan Sukses", image: ukt, date: "2024-01-19" },
      { id: 3, title: "Rakornas Cabang Se-Jawa Tengah Di Semarang", image: rakornas, date: "2024-01-18" },
    ];

   

  const getDataBerita = async () => {
    try {
      const response = await apiServices.getDataBerita();
      console.log('ini data berita', response);
        setDataBerita(response.data);
      setIsLoading(false);
      console.log(response);
    } catch (error) {
      console.log(error);
  }
  }

  const getBeritaRandom = async () => {
    try {
      const response = await apiServices.getBeritaRandom();
       setBeritaRandom(response);
       setIsLoading(false);
      console.log('ini berita random', response);
     
    } catch (error) {
      console.log(error);
      
  }
}

const getBeritaTerbaru = async () => {
  try {
    const response = await apiServices.getBeritaTerbaru();
        setBeritaTerbaru(response);
    setIsLoading(false);
    console.log('ini berita terbaru', response);
    
  }catch (error) {
      console.log(error);
    }
  }
  const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};


      const semuaBerita = [
      

      // { id: 1, title: "Turut Memeriahkan Kejuaraan Pencak Silat Wonosobo Cup", image: rakornas, date: "2024-01-20", content: "Wonosobo Cup dilaksanakan pada tanggal 19 Januari 2024 di Gor Kartojo Wonosobo. Pada kejuaraan ini, PSHT Ranting Kebasen mengirimkan 10 orang peserta yang terdiri dari 5 orang peserta putra dan 5 orang peserta putri." },
      // { id: 2, title: "Latihan Rutin PSHT Ranting Kebasen", image: ukt, date: "2024-01-19", content: "Latihan rutin PSHT Ranting Kebasen dilaksanakan di Halaman Sd 2 Kebasen, Jl. Raya Kebasen No. 1, Kebasen, Kec. Kebasen, Kab. Banyumas, Jawa Tengah." },
    ];

    const indexOfLastBerita = currentPage * beritaPerPage;
    const indexOfFirstBerita = indexOfLastBerita - beritaPerPage;
    const currentBerita = semuaBerita.slice(indexOfFirstBerita, indexOfLastBerita);
    useEffect(() => {
      getBeritaTerbaru();
      getDataBerita()
      getBeritaRandom()
    }, [])
const warnaKategoriList = [
  "text-blue-600",
  "text-green-600",
  "text-red-600",
  "text-yellow-600",
  "text-purple-600",
  "text-pink-600",
  "text-indigo-600",
  "text-teal-600",
];

const hashKategori = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash += str.charCodeAt(i);
  }
  return hash % warnaKategoriList.length;
};


    return (
        <div className='p-8'>
          <div className="bg-amber-500 text-black py-2 px-4 rounded-md mb-6">
          <p>Home / Berita</p>
        </div>
         <h1 className="text-4xl font-semibold mb-4 text-center">Berita</h1>
        <p className="text-lg text-gray-700 mb-8 text-center w-full max-w-2xl mx-auto">
          Berita terbaru tentang PSHT Cabang Kabupaten Banyumas <br /> dan kegiatan yang terkait.
        </p>
        <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Section - Berita Terbaru & Semua Berita */}
          <div className="md:w-2/3">
            <h2 className="text-2xl font-bold mb-6">Berita Terbaru</h2>
            {beritaTerbaru.map((berita) => {
                const warnaKategori = warnaKategoriList[hashKategori(berita.kategori)]
                return (
                  isLoading ?(
                //  pakein skleton
               <Skeleton count={5} /> // Five-line loading skeleton

                  ) :(
              <div key={berita.id} className="bg-white rounded-lg shadow-md mb-6 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleBeritaClick(berita.id)}>
                <img src={baseUrlStorage + berita.gambar} alt={berita.title} className="w-full h-64 object-cover rounded-t-lg" />
                <div className="p-4">
                      <p className="text-sm text-gray-500">{formatDate(berita.waktu) }</p>
                  <h3 className="text-xl font-semibold mb-2">{berita.judul}</h3>
                      <h3 className={`text-lg capitalize font-semibold mb-2 ${warnaKategori}`}>{berita.kategori}</h3>
                  
                  <p className="text-gray-600">{truncateText(berita.isi_berita, 300) }</p>
                </div>
              </div>
                )
              )
              })}


            <h2 className="text-2xl font-bold mb-6">Semua Berita</h2>
         {isLoading ? (
  <div>
    {[...Array(5)].map((_, index) => (
      <div key={index} className="bg-white rounded-lg shadow-md mb-4 flex cursor-pointer hover:shadow-lg transition-shadow">
        <div className="w-1/3 h-48 bg-gray-300 rounded-l-lg"></div>
        <div className="p-4 w-2/3">
          <Skeleton height={20} width="80%" className="mb-2" />
          <Skeleton height={20} width="60%" className="mb-2" />
          <Skeleton height={16} width="90%" className="mb-2" />
          <Skeleton height={16} width="75%" className="mb-2" />
          <Skeleton height={14} width="50%" />
        </div>
      </div>
    ))}
  </div>
) : (
  dataBerita.map((berita) => {
    const warnaKategori = warnaKategoriList[hashKategori(berita.kategori)];
    return (
      <div
        key={berita.id}
        className="bg-white rounded-lg shadow-md mb-4 flex cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => handleBeritaClick(berita.id)}
      >
        <img
          src={baseUrlStorage + berita.gambar}
          alt={berita.title}
          className="w-[150px] h-[150px] object-cover rounded-lg"
        />
        <div className="p-4 w-2/3">
          <h3 className="text-lg font-semibold mb-2">{berita.judul}</h3>
          <h3 className={`text-lg capitalize font-semibold mb-2 ${warnaKategori}`}>{berita.kategori}</h3>
          <p className="text-gray-600 mb-2">{truncateText(berita.isi_berita, 250)}</p>
          <p className="text-sm text-gray-500">{formatDate(berita.waktu)}</p>
        </div>
      </div>
    );
  })
)}


            {/* Pagination */}
            <div className="flex justify-center mt-6 gap-2">
              {[...Array(Math.ceil(semuaBerita.length / beritaPerPage))].map((_, index) => (
                <button
                  key={index + 1}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-4 py-2 rounded ${
                    currentPage === index + 1
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
{/* berita random */}
          <div className="md:w-1/3">
          <h2 className="text-2xl font-bold mb-6">Lainnya</h2>
            {beritaRandom.map((berita) => {
              const warnaKategori = warnaKategoriList[hashKategori(berita.kategori)]
              return (
                isLoading ? (
                 <Skeleton count={5} /> // Five-line loading skeleton

                ) : (
              <div key={berita.id} className="bg-white p-2 rounded-lg shadow-md mb-4 flex cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleBeritaClick(berita.id)}>
                <img src={baseUrlStorage + berita.gambar} alt={berita.title} className="w-[120px] h-[150px] object-cover rounded-lg" />

                <div className="p-4 w-2/3">
                  <h3 className="text-lg font-semibold mb-2">{truncateText(berita.judul, 20) }</h3>
                 <h3 className={`text-lg capitalize font-semibold mb-2 ${warnaKategori}`}>{berita.kategori}</h3>
                            <p className="text-sm text-gray-500">{formatDate(berita.waktu) }</p>
                  <p className="text-gray-600 mb-2">{truncateText(berita.isi_berita, 100) }</p>
        
                </div>
              </div>
             )
            )
  })}
          </div>
              
        </div>
      </div>
      </div>
      
    );
  };

  export default Berita;
