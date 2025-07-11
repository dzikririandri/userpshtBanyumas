import { AiOutlinePhone, AiOutlineMail } from 'react-icons/ai';
import { MdOutlineSportsMartialArts } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";




const Keunggulan =() => {
        return (
            <div className="container mx-auto py-16 px-20">
            <div className="flex justify-between items-center space-x-8">
                {/* First Item */}
                <div className="flex items-center space-x-4">
                    <MdOutlineSportsMartialArts className="text-6xl text-[#2D9C8F]" />
                    <div className='flex flex-col items-start'>
                    <p className='text-3xl font-poppins font-bold'>100+</p>
                    <p className='font-poppins font-bold text-amber-500'>Pelatih</p>
                    <p className='font-poppins font-bold text-amber-500'>Berpengalaman</p>
                    </div>
                </div>

                {/* Second Item */}
                <div className="flex items-center space-x-4">
                    <FaUsers className="text-6xl text-[#2D9C8F]" />
                    <div className='flex flex-col items-start'>
                    <p className='text-3xl font-poppins font-bold'>50+</p>
                    <p className='font-poppins font-bold text-amber-500'>Anggota</p>
                    <p className='font-poppins font-bold text-amber-500'>Telah Bergabung</p>
                    </div>
                </div>

                {/* Third Item */}
                <div className="flex items-center space-x-4">
                    <FaMapLocationDot className="text-6xl  text-[#2D9C8F]" />
                    <div className='flex flex-col items-start'>
                    <p className='text-3xl font-poppins font-bold'>20+</p>
                    <p className='font-poppins font-bold text-amber-500'>Lokasi</p>
                    <p className='font-poppins font-bold text-amber-500'>Latihan</p>
                    </div>
                </div>
            </div>
        </div>
        

        )
}
export default Keunggulan;