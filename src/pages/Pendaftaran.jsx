import React, { useState } from 'react'
import Navbar from '../component/navbar'
import Footer from '../component/Footer'
import Form from '../component/form'
import AlurPendaftaran from '../component/alurpendaftaran'
import apiServices from '../api/apiService'

const Pendaftaran = () => {
  return (
    <div className='p-8'>
      <div className="bg-amber-500 text-black py-2 px-4 rounded-md mb-6">
        <p>Home / pendaftaran</p>
      </div>
           
      <div className='mx-4 md:mx-8 lg:mx-16'>
        <AlurPendaftaran />
      </div>

      <div className='mx-4 md:mx-8 lg:mx-16 my-8'>
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Persyaratan Pendaftaran</h2>
          
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Persyaratan Umum:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Sehat Jasmani dan Rohani: Calon siswa harus dalam kondisi kesehatan yang baik secara fisik dan mental</li>
              <li>Usia: Berusia antara 8 hingga 50 tahun</li>
              <li>Ketaatan pada Peraturan: Sanggup mematuhi Anggaran Dasar/Anggaran Rumah Tangga (AD/ART) PSHT serta peraturan yang berlaku di lingkungan latihan</li>
            </ul>
          </div>
          
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Persyaratan Dokumen:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Mengisi formulir Pendaftaran</li>
              <li>Membayar Biaya Pendaftaran: Rp 150.000 yang dibayarkan ke Rekening BRI : 007701148300505 A/N PSHT CAB BANYUMAS </li>
            </ul>
          </div>
        </div>
      </div>

      <div className='mx-4 md:mx-8 lg:mx-16'>
        <Form />
        <br></br>
      </div>
    </div>
  )
}

export default Pendaftaran
