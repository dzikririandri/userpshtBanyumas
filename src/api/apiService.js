import axios from 'axios';
import { baseUrl } from './apiConfig';

const apiServices = {
  getDataBerita: async () => {
    try {
      const response = await axios.get(`${baseUrl}berita`);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },
  getBeritaTerbaru: async () => {
    try {
      const response = await axios.get(`${baseUrl}beritaterbaru`);
      return response.data;
    } catch (err) {
      return err.response;
    }
  },
  getBeritaRandom: async () => {
    try {
      const response = await axios.get(`${baseUrl}beritarandom`);
      return response.data;
    } catch (err) {
      return err.response;
    }
  },
  getBeritaById: async (id) => {
    try {
      const response = await axios.get(`${baseUrl}berita/${id}`);
      return response.data;
    } catch (err) {
      return err.response;
    }
  },
  getDataLokasiLatihan: async () => {
    try {
      const response = await axios.get(`${baseUrl}lokasi-latihan`);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },
  getDataLokasiLatihanAll: async () => {
    try {
      const response = await axios.get(`${baseUrl}lokasi-latihan-all`);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },

  getDataStrukturOrganisasi: async () => {
    try {
      const response = await axios.get(`${baseUrl}struktur`);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },
  getDataStrukturAll: async () => {
    try {
      const response = await axios.get(`${baseUrl}struktur-all`);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },
  postDataPendaftaran: async (data) => {
    try {
      const response = await axios.post(`${baseUrl}pendaftar`, data);
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },
};
export default apiServices;
