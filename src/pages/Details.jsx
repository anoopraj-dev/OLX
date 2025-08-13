import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../mockData'
import Navbar from '../components/Navbar';
import Menubar from '../components/Menubar';
import heart from '../assets/heart.png'
import share from '../assets/share.png'
import left from '../assets/leftArrows.png'
import right from '../assets/rightArrow.png'
import Footer from '../components/Footer';

const Details = () => {
  const { id } = useParams();

  const product = products.find(p => p.id === Number(id));
  console.log(product)
  return (
    <div className='bg-slate-100 min-h-screen'>
      <Navbar />
      <Menubar />
      <div className='flex flex-col lg:flex-row px-5 md:px-16 lg:px-48 justify-center py-10 gap-5 '>
        <div className='shadow-sm w-full lg:w-3/5 bg-white'>
          <div className='border border-neutral-400 flex justify-center items-center gap-3'>
            <div className='flex items-center cursor-pointer'>
              <img src={left} alt="" className='h-10 md:h-12' />
            </div>
            <img src={product.images[0]} alt="" className='w-full max-w-md md:max-w-lg lg:max-w-xl object-contain' />
            <div className='flex items-center cursor-pointer'>
              <img src={right} alt="" className='h-10 md:h-12' />
            </div>
          </div>
          <div className='flex overflow-x-auto py-5 gap-3 border border-neutral-400 px-4 md:px-8'>
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                className='w-20 h-20 md:w-24 md:h-24 flex-shrink-0 object-cover rounded'
              />
            ))}
          </div>
          <div className='border border-neutral-400 p-6 md:p-12 bg-white shadow-sm rounded-sm'>
            <h1 className='text-xl md:text-2xl font-semibold mb-3'>Description</h1>
            <p className='mb-1'>Category : {product.category}</p>
            <p className='text-wrap'>{product.description}</p>
          </div>
        </div>
        <div className='flex flex-col gap-5 w-full lg:w-2/5'>
          <div className='shadow-md p-6 md:p-12 border border-neutral-400 rounded-sm bg-white'>
            <div className='flex items-center gap-4'>
              <h1 className='text-2xl md:text-3xl font-bold'>₹ {product.price}</h1>
              <img src={heart} alt="" className='h-6 w-6 md:h-7 md:w-7 cursor-pointer' />
              <img src={share} alt="" className='h-6 w-6 md:h-7 md:w-7 cursor-pointer' />
            </div>
            <div className='flex flex-col gap-1 py-4'>
              <p className='text-lg md:text-xl'>{product.productName}</p>
              <p className='text-sm md:text-base text-gray-600'>{product.location}</p>
            </div>
          </div>
          <div className='shadow-md p-6 md:p-12 border border-neutral-400 rounded-sm bg-white'>
            <h1 className='text-lg md:text-xl'>Posted by <span className='font-bold text-blue-900'>{product?.seller?.name}</span></h1>
            <button className='font-bold text-blue-900 border border-blue-950 p-2 w-full rounded-sm my-3 hover:bg-blue-100 transition'>
              Chat with Seller
            </button>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Details
