import React from 'react';

const AlurPendaftaran = () => {
    const steps = [
        {
            step: "1",
            title: "Registrasi Online",
            description: "Calon anggota mengisi formulir pendaftaran online melalui website ini."
        },
        {
            step: "2",
            title: "Pembayaran Administrasi",
            description: "Lakukan pembayaran ke rekening cabang BRI : 007701148300505 A/N PSHT Cab Banyumas." 
        },
        {
            step: "3",
            title: "Verifikasi pendaftaran ",
            description: "Data yang telah diisi akan diverifikasi oleh pengurus PSHT Banyumas."
        },
        {
            step: "4",
            title: "Memasuki Group WhatsApp",
            description: "Setelah verifikasi berhasil, link group WhatsApp akan dikirimkan melalui email. Jika tidak mendapatkan balasan maka silahkan hubungi pengurus PSHT Banyumas"
        },
       
    ];

    return (
        <div>
           
           
            {/* Title */}
            <h1 className="text-4xl font-semibold mb-4 text-center">Alur Pendaftaran</h1>
            <p className="text-lg text-gray-700 mb-8 text-center w-full max-w-2xl mx-auto">
                Ikuti langkah-langkah mudah berikut untuk menjadi bagian dari PSHT Cabang Banyumas.
            </p>

            {/* Steps Section */}
            <section className="container mx-auto py-16 px-8">

            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4  gap-4">
                {steps.map((step, index) => (
                    <div
                    key={index}
                    className="bg-white shadow-md rounded-lg p-6 border-l-4 border-amber-500"
                    >
                        <div className="flex items-center mb-4">
                            <span className="w-12 h-12 flex items-center justify-center bg-amber-500 text-white font-bold rounded-full mr-4">
                                {step.step}
                            </span>
                            <h2 className="text-xl font-semibold">{step.title}</h2>
                        </div>
                        <p className="text-gray-700">{step.description}</p>
                    </div>
                ))}
            </div>
                </section>

        </div>
    );
};

export default AlurPendaftaran;
