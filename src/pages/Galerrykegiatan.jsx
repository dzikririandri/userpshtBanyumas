import React from 'react';
import Navbar from '../component/navbar';
import Footer from '../component/Footer';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import latihanrutin from '../asset/image/11.jpg';
import ukt from '../asset/image/9.jpg';
import gambar from '../asset/image/14.jpg';
import gambar2 from '../asset/image/14.jpg';
import gambar1 from '../asset/image/Logo (4) 2.png';
import gambarrev from '../asset/image/orgstruktur.jpg';

const Galery = () => {
    const images = [
        { src: latihanrutin, title: "Latihan Rutin", desc: "Latihan bersama di Ranting Purwokerto Utara" },
        { src: ukt, title: "Ujian Kenaikan Tingkat", desc: "UKT Semester Ganjil 2023" },
        { src: gambar, title: "Acara Ceremonial", desc: "Pembukaan Latihan Gabungan 2023" },
        { src: gambar2, title: "Kejuaraan PSHT", desc: "Kejuaraan tingkat nasional 2023" },
        { src: gambarrev, title: "Pelantikan Warga Baru", desc: "Pelantikan warga tingkat 1 tahun 2023" },
    ];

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
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    return (
        <div>
          
            <section className="container mx-auto py-16 px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-poppins mb-4">
                        Galeri Kegiatan PSHT Cab Kabupaten Banyumas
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
        
        </div>
    );
}

export default Galery;
