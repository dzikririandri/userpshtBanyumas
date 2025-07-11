import React, { useState, useEffect } from 'react';
import apiServices from '../api/apiService';
import { baseUrlStorage } from '../api/apiConfig';
import 'react-loading-skeleton/dist/skeleton.css';

const LokasiLatihan = () => {
  const [dataLokasiLatihan, setDataLokasiLatihan] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getDataLokasiLatihan = async () => {
    try {
      const response = await apiServices.getDataLokasiLatihanAll();
      console.log('data lokasi latihan',response)
      setDataLokasiLatihan(response);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDataLokasiLatihan();
  }, []);

  return (
    <div className="p-8">
      <div className="bg-amber-500 text-black py-2 px-4 rounded-md mb-6">
        <p>Home / Lokasi Latihan</p>
      </div>
      
      <h1 className="text-4xl font-semibold mb-4 text-center">Lokasi Latihan</h1>
      <p className="text-lg text-gray-700 mb-8 text-center w-full max-w-2xl mx-auto">
        Temukan Tempat Kami Berlatih dan Berkumpul. Berikut Adalah Lokasi Latihan Kami.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          [...Array(6)].map((_, index) => (
            <div key={index} className="shadow-lg rounded-lg overflow-hidden bg-gray-300 h-60 animate-pulse"></div>
          ))
        ) : (
          dataLokasiLatihan.map((lokasi) => (
            <div key={lokasi.id} className="shadow-lg rounded-lg overflow-hidden bg-white">
              <img
                src={baseUrlStorage + lokasi.gambar}
                alt="Lokasi Latihan"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">{lokasi.nama_ranting}</h2>
                <p className="text-gray-600 mt-2">{lokasi.alamat}</p>
                <p className="text-sm text-gray-600">Jadwal: {lokasi.jadwal_latihan}</p>
                <p className="text-sm text-gray-600">Waktu: {lokasi.waktu_mulai} - {lokasi.waktu_selesai}</p>
                <p className="text-sm text-gray-600">Pelatih: {lokasi.pelatih}</p>
                <p className="text-sm text-gray-600">No. Telp: {lokasi.no_pelatih}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LokasiLatihan;
