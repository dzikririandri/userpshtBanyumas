import React from "react";

const AdArt = () => {
  return (
    <div className="min-h-screen bg-gray-100 pt-20 pb-24 px-6 md:px-12 lg:px-24">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART)</h1>
      <div className="relative pb-[75%] h-0 overflow-hidden rounded-lg shadow-md border">
        <iframe
          src="https://online.flipbuilder.com/hfut/sdbb/"
          title="AD/ART PSHT"
          className="absolute top-0 left-0 w-full h-full"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default AdArt;
