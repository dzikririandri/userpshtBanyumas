import React from "react";

const ContactKami = () => {
  return (
    <div className="min-h-screen bg-gray-100 pt-20 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Contact Kami</h1>

        <div className="bg-white shadow-md rounded-lg p-6">
          <p className="text-gray-700 mb-4">
            Jika Anda memiliki pertanyaan, saran, atau ingin mengetahui lebih lanjut tentang Persaudaraan Setia Hati Terate (PSHT) Cabang Kabupaten Banyumas, silakan hubungi kami melalui informasi di bawah ini:
          </p>

          <ul className="space-y-3 text-gray-800 text-base">
            <li>
              📍 <strong>Alamat Sekretariat:</strong><br />
              Gerumbul Dalawangi Rt01/Rw06, Desa Dalawangi, Kecamatan Cilongok, Kabupaten Banyumas, Jawa Tengah 53100
            </li>
            <li>
              📞 <strong>Telepon / WA:</strong> <a href="tel:+6282326293174" className="text-blue-600 hover:underline">+62 823-2629-3174</a>
            </li>
            <li>
              ✉️ <strong>Email:</strong> <a href="mailto:pshtbanyumas@gmail.com" className="text-blue-600 hover:underline">pshtbanyumas@gmail.com</a>
            </li>
           
          </ul>
        </div>

        {/* Optional: Google Maps Embed */}
        <div className="mt-8">
          <h2 className="text-xl text-centerfont-semibold mb-4">Lokasi Sekretariat</h2>
          <div className="w-full h-64 rounded-lg overflow-hidden shadow-md border">
            <iframe
              title="Lokasi Sekretariat PSHT Banyumas"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63325.150285078725!2d109.1954087!3d-7.4242781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6531d238b5c78f%3A0x83e61f738f0c23e4!2sPurwokerto%2C%20Banyumas%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1690000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactKami;
