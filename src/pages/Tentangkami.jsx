import React from 'react';
import { motion } from 'framer-motion';
import tentangKamiImage from '../asset/image/14.jpg';

const fadeInVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const TentangKami = () => {
  return (
    <div className="container mx-auto py-16 px-8">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInVariants}
        className="text-center"
      >
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Tentang Kami</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          PSHT Cabang Kabupaten Banyumas adalah sebuah organisasi pencak silat "Persaudaraan Setia Hati Terate Pusat Madiun" yang berdedikasi untuk melestarikan dan memajukan budaya pencak silat.
        </p>
      </motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInVariants}
        className="flex flex-col md:flex-row items-center mt-12"
      >
        <img src={tentangKamiImage} alt="Tentang Kami" className="w-full md:w-1/2 rounded-lg shadow-lg" />
        <div className="md:w-1/2 md:pl-8 mt-6 md:mt-0">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Visi & Misi</h2>
          <ul className="text-lg text-gray-600 list-disc pl-5">
            <li>Menjaga dan melestarikan warisan budaya pencak silat.</li>
            <li>Membangun karakter dan kedisiplinan dalam bela diri.</li>
            <li>Meningkatkan prestasi atlet pencak silat di tingkat nasional.</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
};

export default TentangKami;
