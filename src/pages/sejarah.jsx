import React from 'react';
import Navbar from '../component/navbar';
import Footer from '../component/Footer';
import sejarahImage from '../asset/image/champions.jpg';

const Sejarah = () => {
  return (
    <div>
      <section className="bg-gray-100 py-16 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-amber-500 mb-6">Sejarah PSHT</h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Persaudaraan Setia Hati Terate (PSHT) adalah organisasi pencak silat yang berdiri pada tahun 1922 oleh Ki Hadjar Hardjo Oetomo. 
            Berawal dari niat luhur untuk membangun persaudaraan sejati dan menjaga seni bela diri tradisional Indonesia.
          </p>
        </div>
      </section>

      <section className="container mx-auto py-16 px-8 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-6 md:mb-0">
          <img src={sejarahImage} alt="Sejarah PSHT" className="w-full h-auto rounded-lg shadow-lg" />
        </div>
        <div className="md:w-1/2 md:pl-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Awal Mula Berdirinya</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            PSHT berkembang pesat sejak didirikan, mengajarkan nilai-nilai luhur seperti kejujuran, disiplin, dan persaudaraan. 
            Dengan sistem latihan yang terstruktur, PSHT telah melahirkan banyak pendekar yang menjunjung tinggi budaya pencak silat.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Sampai saat ini, PSHT terus berkembang di berbagai daerah di Indonesia bahkan hingga ke mancanegara, 
            menjadi salah satu perguruan pencak silat terbesar dengan jutaan anggota.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Sejarah;
