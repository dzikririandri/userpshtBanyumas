
import React, {useState, useEffect } from 'react';
import { FaFacebook, FaTwitter, FaWhatsapp, FaLink } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Navbar from '../component/navbar';
import  apiServices from '../api/apiService';
import { useNavigate } from 'react-router-dom';
import { baseUrl } from '../api/apiConfig';
import { baseUrlStorage } from '../api/apiConfig';
const DetailBerita = () => {
  const shareUrl = window.location.href;
  const title = "Judul Berita";
  const {id} = useParams();
 const {judul} = useParams();
 const [dataBerita,setDataBerita] = useState([]);
 const [beritaRandom,setBeritaRandom] = useState([]);
 const getBeritaById = async () => {
  try {
    const response = await apiServices.getBeritaById(id);
    console.log(response);
    setDataBerita(response);
  } catch (error) {
    console.log(error);
  }
}
  const navigate = useNavigate();
    const handleBeritaClick = (beritaId) => {
      // navigate(`/berita/${beritaId}`);
       window.location.href = "/berita/" + beritaId;
      window.scrollTo(0, 0); // Kembali ke atas setelah navigasi
    };
const getBeritaRandom = async () => {
    try {
      const response = await apiServices.getBeritaRandom();
      console.log('ini berita random', response);
      setBeritaRandom(response);
    } catch (error) {
      console.log(error);
      
  }
}
 function formatDate(isoString) {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
  // Previous share functions remain the same
  const shareToFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
  };

  const shareToTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`, '_blank');
  };

  const shareToWhatsapp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + shareUrl)}`, '_blank');
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Link copied to clipboard!');
  };
  function formatIsiBerita(teks) {
    if (!teks) return "";
  
    // Pisahkan berdasarkan titik yang diikuti spasi (anggap akhir kalimat)
    const kalimatArray = teks.split(/(?<=\.)\s+/);
  
    const paragrafArray = [];
    for (let i = 0; i < kalimatArray.length; i += 3) {
      // Gabungkan tiap 3 kalimat jadi satu paragraf
      const paragraf = kalimatArray.slice(i, i + 3).join(" ");
      paragrafArray.push(paragraf);
    }
  
    return paragrafArray;
  }

  // Sample related news data
  const relatedNews = [
    {
      id: 1,
      title: "Berita Terkait 1",
      image: "/path-to-image-1.jpg",
      date: "2024-01-01",
      excerpt: "Lorem ipsum dolor sit amet consectetur adipisicing elit..."
    },
    {
      id: 2,
      title: "Berita Terkait 2",
      image: "/path-to-image-2.jpg",
      date: "2024-01-02",
      excerpt: "Consectetur adipisicing elit, sed do eiusmod tempor..."
    },
    {
      id: 3,
      title: "Berita Terkait 3",
      image: "/path-to-image-3.jpg",
      date: "2024-01-03",
      excerpt: "Ut enim ad minim veniam, quis nostrud exercitation..."
    }
  ];

  useEffect(() => {
    getBeritaById();
    getBeritaRandom()

  }, []);

  useEffect(() => {
    getBeritaById();
    getBeritaRandom();

  }, [id]);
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
    <div>
    <div className="container w-11/12 mx-auto my-8 px-8 py-8">
      {/* Previous content remains the same */}
      <div className="bg-white rounded-lg shadow-lg py-8 px-12 mb-8">
        <h1 className="text-3xl font-bold mb-4">{dataBerita ? dataBerita.judul : ''}</h1>
        
        <img 
          src={dataBerita ? baseUrlStorage + dataBerita.gambar : '' } 
          alt="News Cover" 
          className="w-10/12 md:w-8/12 h-96 object-cover rounded-lg mb-6"
        />

        <div className="text-gray-600 mb-4">
          <span className="mr-4">Dipublikasikan: {dataBerita ? formatDate( dataBerita.waktu ): ''}</span>
          <span>Author: Admin</span>
        </div>
       <div>
  {dataBerita && dataBerita.kategori && (
    <h3 className={`text-lg capitalize font-semibold mb-2 ${warnaKategoriList[hashKategori(dataBerita.kategori)]}`}>
      {dataBerita.kategori}
    </h3>
  )}
</div>


<div className="prose max-w-none mb-8 text-justify">
  {dataBerita.isi_berita &&
    formatIsiBerita(dataBerita.isi_berita).map((paragraf, index) => (
      <p key={index}>{paragraf}</p>
    ))}
</div>

        <div className="flex space-x-4 border-t pt-4">
          <button
            onClick={shareToFacebook}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FaFacebook />
            <span>Share</span>
          </button>

          <button
            onClick={shareToTwitter}
            className="flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600"
          >
            <FaTwitter />
            <span>Tweet</span>
          </button>

          <button
            onClick={shareToWhatsapp}
            className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            <FaWhatsapp />
            <span>WhatsApp</span>
          </button>

          <button
            onClick={copyLink}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            <FaLink />
            <span>Copy Link</span>
          </button>
        </div>
      </div>

      {/* Related News Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Lainnya</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {beritaRandom.map((berita) => (
            // <Link to={`/berita/${berita.id}`} key={berita.id}>
              <div onClick={() => handleBeritaClick(berita.id)} key={berita.id} className="cursor-pointer bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow" >
                <img 
                  src={baseUrlStorage + berita.gambar} 
                  alt={berita.judul}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{berita.judul}</h3>
                  <p className="text-gray-600 text-sm mb-2">{formatDate(berita.waktu) }</p>
                  {/* <p className="text-gray-700 text-sm line-clamp-2">{berita.excerpt}</p> */}
                </div>
              </div>
          //  </Link>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default DetailBerita;
