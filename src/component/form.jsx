import React, { useState, useEffect } from 'react';
import { InputText } from './inputtext';
import { Dropdown } from './Dropdown';
import { FileInput } from './fileinput';
import { RadioButton } from './Radiobutton';
import sucess from '../asset/image/sucsess.png'
import apiServices from '../api/apiService';
import Swal from 'sweetalert2';

const Form = () => {
    const [gender, setGender] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [phone, setPhone] = useState('');
    const [parentPhone, setParentPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [parentName, setParentName] = useState('');
    const [file, setFile] = useState(null);
    const [dataLokasiLatihan, setDataLokasiLatihan] = useState([]);


const [isEditing, setIsEditing] = useState(false);
const [formData, setFormData] = useState({
      nama: '',
  email: '',
  no_telp: '',
  alamat: '',
  jenis_kelamin: '',
  tempat_lahir: '',
  tanggal_lahir: '',
  nama_orangtua_wali: '',
  no_telp_orangtua_wali: '',
  lokasi_latihan: '',
  pernah_ikut_pencak_silat: 0,
  punya_riwayat_penyakit: 0,
  nama_penyakit: '',
  nama_perguruan_pencak_silat: '',
  bukti_pembayaran: null
});
const getDataLokasiLatihan = async () => {
    try {
      const response = await apiServices.getDataLokasiLatihanAll();
      console.log('lokasi latihan', response);
      console.log(response);
      setDataLokasiLatihan(response);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getDataLokasiLatihan();
  }, []);
const [selectedFile, setSelectedFile] = useState(null);



   const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    
    if (isEditing) {
      console.log(formData);
      
    } else {
        console.log(formData);
        const formDataKirim = new FormData();
Object.entries(formData).forEach(([key, value]) => {
  formDataKirim.append(key, value);
});
formDataKirim.append('gambar', selectedFile);
console.log(selectedFile);
  try {
  const response = await apiServices.postDataPendaftaran(formDataKirim);
  console.log(response);

  Swal.fire({
    title: "Formulir Pendaftaran Berhasil Dikirim!",
    text: "Konfirmasi dikirimkan via WhatsApp.",
    icon: "success",
    confirmButtonText: "OK",
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.reload();
    }
  });

} catch (err) {
  console.log(err);
}

    }
    setFormData({
       nama: '',
  email: '',
  no_telp: '',
  alamat: '',
  jenis_kelamin: '',
  tempat_lahir: '',
  tanggal_lahir: '',
  nama_orangtua_wali: '',
  no_telp_orangtua_wali: '',
  lokasi_latihan: '',
  pernah_ikut_pencak_silat: false,
  punya_riwayat_penyakit: false,
  nama_penyakit: '',
  nama_perguruan_pencak_silat: '',
  bukti_pembayaran: null
    });
};
    const [showModal, setShowModal] = useState(false);

    const handleGenderChange = (e) => {
        setGender(e.target.value);
    };

    const handleBirthDateChange = (e) => {
        setBirthDate(e.target.value);
    };

    const handlePhoneChange = (e) => {
        setPhone(e.target.value);
    };

    const handleParentPhoneChange = (e) => {
        setParentPhone(e.target.value);
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handleAddressChange = (e) => {
        setAddress(e.target.value);
    };

    const handleParentNameChange = (e) => {
        setParentName(e.target.value);
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };
    const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
        setFormData((prev) => ({
            ...prev,
            [name]: files[0] || null,
        }));
    } else {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
};

    return (
      <div classsaName="mx-4 md:mx-8 lg:mx-16">
        <h1 className=' text-center text-3xl font-bold mb-2'>Formulir Pendaftaran</h1>
        <p className=' text-center text-lg'>Silahkan isi formulir dengan benar dan lengkap</p>
        <br></br>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6 bg-white border-4 border-amber-500 shadow-lg rounded-lg px-6 py-6">
            {/* Left Section */}
            <div className="space-y-4">
                <InputText name="nama" label="Nama Lengkap :" placeholder={'Masukan Nama Lengkap'} onChange={handleChange} />
                <RadioButton
                    label="Jenis Kelamin :"
                    value={formData.jenis_kelamin}
                    name="jenis_kelamin"
                    options={[
                        { label: 'Laki-Laki', value: 'Laki-laki' },
                        { label: 'Perempuan', value: 'Perempuan' },
                    ]}
                    onChange={handleChange}
                />
                <InputText  name="tempat_lahir" label="Tempat Lahir :" placeholder={'Masukan Tempat Lahir' } onChange={handleChange} />
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Tanggal Lahir :</label>
                    <input
                    name='tanggal_lahir'
                        type="date"
                        value={formData.tanggal_lahir}
                        onChange={handleChange}
                        className="px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-full"
                    />
                </div>
                <InputText name="no_telp" label="Nomor Telphone :" placeholder={'contoh : 08123456789'} onChange={handleChange} />
                <InputText name="email" label="Email :" placeholder={'email@gmail.com'} onChange={handleChange}/>
                
                
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Alamat :</label>
                    <textarea
                    name='alamat'
                        value={formData.alamat}
                        onChange={handleChange}
                        placeholder="Masukkan alamat lengkap"
                        className="px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 w-full"
                        rows="4"
                    />
                </div>
            </div>

            {/* Right Section */}
            <div className="space-y-4">
            <InputText name="nama_orangtua_wali" label="Nama Orang Tua :" placeholder={'Masukan Nama Orang Tua'} onChange={handleChange} />
            <InputText name="no_telp_orangtua_wali" label="Nomor Telepon Orang Tua :" placeholder={'Masukan Nomor Telpon Orang Tua'} onChange={handleChange}/>
               
                <RadioButton
                    label="Apakah Pernah Mengikuti Perguruan Pencak Silat lain ?"
                    name="pernah_ikut_pencak_silat"
                    options={[
                        { label: 'Ya', value: 1 },
                        { label: 'Tidak', value: 0 },
                    ]}
                    onChange={handleChange}
                />
                <InputText name="nama_perguruan_pencak_silat" label="Nama Perguruan Pencak Silat :" placeholder={'Masukan Nama Perguruan Pencak Silat'} onChange={handleChange}/>
                <RadioButton
                    label="Apakah Mempunyai riwayat Penyakit ?"
                    name="punya_riwayat_penyakit"
                    options={[
                        { label: 'Ya', value: 1 },
                        { label: 'Tidak', value: 0 },
                    ]}
                    onChange={handleChange}
                />
                <InputText name="nama_penyakit" label="Nama Penyakit :" placeholder={'Contoh : Patah Tulang, Magh'} onChange={handleChange} />
                <div className="mb-4 flex flex-col item-center justify-center ">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Upload Foto KTP/Kartu Identitas :</label>
                    <input
                    type='file'
                        name="ktp_identitas"
                        onChange={handleChange}
                        className="p-2 border border-gray-300 rounded"
                    />
                </div>
            </div>
             

            {/* Bottom Section */}
            <div className="col-span-2 space-y-4">
                <Dropdown
                name="lokasi_latihan"
                    label="Pilih Lokasi Latihan :"
                   options={dataLokasiLatihan.map((lokasi) => ({
        label: lokasi.nama_ranting,
        value: lokasi.nama_ranting
    }))}
                    onChange={handleChange}
                    placeholder="Pilih Lokasi Latihan"
                />
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Rekening BRI : 007701148300505 A/N PSHT CAB BANYUMAS </label>
                    </div>
                <div className="mb-4 flex flex-col item-center justify-center ">
                    <label className="block text-gray-700 text-sm font-medium mb-1">Upload Bukti Pembayaran :</label>
                    <input
                    name='bukti_pembayaran'
                        type="file"
                        onChange={handleChange}
                        className="p-2 border border-gray-300 rounded"
                    />
                </div>
                <button type="submit" className="w-full p-2 bg-amber-500 text-white rounded mt-4">Daftar Sekarang</button>
            </div>
        </form>
        {/* Success Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
                        <div className="text-center">
                            <img 
                                src={sucess}
                                alt="Success" 
                                className="mx-auto w-24 h-24 mb-4"
                            />
                            <h2 className="text-2xl font-bold text-green-600 mb-4">
                                Selamat Pendaftaran Telah dikirim!
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Selanjutnya tunggu konfirmasi dari admin melalui email yang didaftarkan
                            </p>
                            <button
                                onClick={() => setShowModal(false)}
                                className="bg-amber-500 text-white px-6 py-2 rounded hover:bg-amber-600"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
</div>
    );
};

export default Form;
