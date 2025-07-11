import React,  { useEffect } from 'react'
import Navbar from '../component/navbar'
import gambar from '../asset/image/14.jpg'
import Keunggulan from '../component/Keunggulan'
import gambar1 from '../asset/image/Logo (4) 2.png'
import gambar2 from '../asset/image/14.jpg'
import gambartentangkami from '../asset/image/14.jpg'
import gambargabung from '../asset/image/12.jpg'
import pimpinan from '../asset/image/Pimpinan.png'
import latihanrutin from '../asset/image/11.jpg'
import ukt from '../asset/image/9.jpg'
import campions from '../asset/image/champions.jpg'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import apiServices from '../api/apiService'
import { baseUrlStorage } from '../api/apiConfig'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";



const Beranda = () => {
  const [dataBerita,setDataBerita] = useState([]);
  const [dataBeritaTerbaru, setDataBeritaTerbaru] = useState([]);
  const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

    
  const navigate = useNavigate();
  const handleDaftar = () => {
        navigate('/pendaftaran');
        window.scrollTo(0, 0);
    };
  const handleBerita = () => {
        navigate('/berita');
    };
  // const handleBeritaClick = (beritaId) => {
  //     navigate(/berita/${beritaId});
  //   };
const getDataBerita = async () => {
  try {
    const response = await apiServices.getDataBerita();
    console.log(response);
    setDataBerita(response);
  } catch (error) {
    console.log(error);
  }
}
 const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};


const images = [
  { src: latihanrutin, title: "Latihan Rutin", desc: "Latihan bersama di Ranting Purwokerto Utara" },
  { src: ukt, title: "Ujian Kenaikan Tingkat", desc: "UKT Semester Ganjil 2023" },
  { src: gambar, title: "Acara Ceremonial", desc: "Pembukaan Latihan Gabungan 2023" },
  { src: gambar2, title: "Kejuaraan PSHT", desc: "Kejuaraan tingkat nasional 2023" },
  { src: gambar1, title: "Pelantikan Warga Baru", desc: "Pelantikan warga tingkat 1 tahun 2023" },
];

const getDataBeritaTerbaru = async () => {
  try {
    const response = await apiServices.getBeritaTerbaru();
    console.log(response);
    setDataBeritaTerbaru(response);
  } catch (error) {
    console.log(error);
  }
}
useEffect(() => {
  getDataBeritaTerbaru();
  getDataBerita()
}, [])
const handleBeritaClick = (beritaId) => {
      navigate(`/berita/${beritaId}`);
      window.scrollTo(0, 0);
    };
const handlePendaftarClick = () => {
      navigate('/pendaftaran');
      window.scrollTo(0, 0);
}    

 
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
    };
return (
        <div>
          
                 <section className="bg-black text-white px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center  font-poppins ">
        {/* Left side - Title and Subtitle */}
        <div className="flex flex-col space-y-4 w-full md:w-1/2">
          <h1 className="text-4xl font-bold leading-loose">Mengukir Prestasi, Menjunjung
Tinggi Persaudaraan</h1>
          <p className="text-lg font-poppins">Memperkuat Persaudaraan dan Memajukan Pencak Silat Sebagai warisan budaya yang membanggakan di Kabupaten Banyumas.</p>
        </div>

        {/* Right side - Image */}
        <div className="w-full self-end  md:w-1/2">
          <img src={pimpinan} alt="Example" className="w-full h-auto rounded-lg" />
        </div>
      </div>
    </section>
    <Keunggulan />
    <div className='container mx-auto py-16 px-8'>
        <div className='flex justify-between items-center'>
            <div className='relative w-1/2'>
            <img src={gambartentangkami} alt="Example" className="w-full h-96 rounded-lg mb-4" />
            </div>
            <div className='w-1/2 pl-8'> 
            <h2 className='text-xl font-bold font-poppins text-amber-500 mb-4'>Tentang Kami</h2>
            <h3 className='text-3xl font-bold font-poppins mb-4'>PSHT Cabang </h3>
                <h3 className='text-3xl font-bold font-poppins mb-4'>Kabupaten Banyumas</h3>
            <p className='text-lg font-poppins mb-4'>Kami adalah sebuah organisasi yang berdedikasi untuk melestarikan dan memajukan budaya pencak silat di Kabupaten Banyumas. Dengan komitmen kuat untuk menjaga tradisi dan keunikan budaya, kami berkomitmen untuk membawa keajaiban pencak silat ke dalam kehidupan sehari-hari masyarakat Kabupaten Banyumas.</p>

            </div>
            </div> 

    </div>
    <div className='container mx-auto py-16 px-8'>
        <div className='flex justify-between items-center'>
            <div className='w-1/2 pl-8'> 
            <h2 className='text-xl font-bold font-poppins text-amber-500 mb-4'>Tunggu apa lagi?</h2>
            <h3 className='text-3xl font-bold font-poppins mb-4'>Bergabunglah Bersama </h3>
                <h3 className='text-3xl font-bold font-poppins mb-4'>Kami!</h3>
            <p className='text-lg font-poppins mb-4'>Latihan Rutin Kami tidak hanya membangun keterampilan silat, namun juga mempererat persaudaraan.
Tidak Perlu Khawatir Jika Anda pemula? Kami Tidak membeda-bedakan LatarBelakangmu. Daftar sekarang untuk merasakan pengalaman yang tak terlupakan !</p>
        <button onClick={handleDaftar} className='bg-amber-500 text-white font-bold py-2 px-4 rounded-md hover:bg-amber-600'>Daftar Sekarang</button>
            </div>
            <div className='relative w-1/2'>
            <img src={gambargabung} alt="Example" className="w-full h-auto rounded-lg mb-4" />
            </div>
            </div> 

    </div>
    <section className="container mx-auto py-16 px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold font-poppins mb-4">
          Galery Kegiatan PSHT Cab Kabupaten Banyumas
        </h2>
        <p className="text-lg font-poppins text-gray-600 max-w-2xl mx-auto">
          Dokumentasi berbagai kegiatan dan momen berharga PSHT Cabang Kabupaten Banyumas dalam membina persaudaraan dan mengembangkan seni pencak silat.
        </p>
      </div>
      <Slider {...settings}>
        {images.map((item, index) => (
          <div key={index} className="px-2">
            <div className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img src={item.src} alt={item.title} className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="font-poppins font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>

<section className="container mx-auto py-16 px-8">
  <h1 className="text-3xl font-semibold mb-4 text-center">Berita Terbaru</h1>
  <p className="text-lg font-poppins mb-6 text-center">
    Baca Berita Terbaru kami Agar Tidak Ketinggalan Informasi
    Seputar Latihan, Berita Cabang, dll.
  </p>

  {/* Main News */}
  {dataBeritaTerbaru?.length > 0 && dataBeritaTerbaru[0] && (
    <div className="lg:col-span-2 bg-white rounded-lg flex gap-6 shadow p-6">
      {dataBeritaTerbaru[0]?.gambar && (
        <img
          src={baseUrlStorage + dataBeritaTerbaru[0].gambar}
          alt="PSHT Karanglewas"
          className="rounded-lg w-[250px] h-[150px] object-cover"
        />
      )}
      <div>
        <h2 className="text-xl font-bold mb-2">
          {dataBeritaTerbaru[0]?.judul || "Judul Tidak Tersedia"}
        </h2>
        <p className="text-sm text-gray-500 mb-2">
          {formatDate(dataBeritaTerbaru[0]?.waktu) || "Waktu Tidak Tersedia"}
        </p>
        <p className="text-gray-700 mb-4">
          {truncateText(dataBeritaTerbaru[0]?.isi_berita,650) || "Isi Berita Tidak Tersedia"}
        </p>
      </div>
    </div>
  )}

  {/* Button Lihat Selengkapnya */}
  <div className="mt-6 text-center">
    <button 
      onClick={handleBerita} 
      className="bg-amber-500 text-white font-bold py-2 px-6 rounded-md hover:bg-amber-600 transition-all"
    >
      Lihat Semua
    </button>
  </div>
</section>




    
        </div>
    )
}
export default Beranda