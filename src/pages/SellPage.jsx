import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '../Firebase/firebase'
import { useAuth } from '../contexts/AuthContext'
import Footer from '../components/Footer'

const SellPage = () => {
  const navigate = useNavigate()
  const [product, setProduct] = useState({
    productName: '',
    price: '',
    category: '',
    description: ''
  })
  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)

  const handleChange = e => {
    const { name, value } = e.target
    setProduct(prev => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = async e => {
    const image = e.target.files[0]
    if (!image) return
    setUploading(true)
    const data = new FormData()
    data.append('file', image)
    data.append('upload_preset', 'olx-react-clone')
    data.append('cloud_name', 'dbl3awuhf')

    const res = await fetch(
      'https://api.cloudinary.com/v1_1/dbl3awuhf/image/upload',
      { method: 'POST', body: data }
    )
    const imgData = await res.json()
    setImages(prev => [...prev, imgData.secure_url])
    setUploading(false)
  }

  const {user} = useAuth();

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      await addDoc(collection(db, 'products'), {
        ...product,
        
        images,
        createdAt: new Date(),
        seller:user.displayName
      })
      navigate('/')
    } catch (error) {
      console.error('Error adding document: ', error)
    }
  }

  const formValid =
    product.productName.trim() &&
    product.price.trim() &&
    product.category.trim() &&
    product.description.trim() &&
    images.length > 0

  return (
    <div>
      <Navbar />
      <div className='max-w-4xl mx-auto p-4 sm:p-6 md:p-10 bg-white rounded-lg shadow-lg'>
        <div className='flex items-center mb-6'>
          <button
            type='button'
            onClick={() => navigate(-1)}
            className='mr-4 px-3 py-1 sm:px-4 sm:py-2 bg-gray-200 hover:bg-gray-300 rounded-md text-sm sm:text-base transition'
          >
            ← Back
          </button>
          <h1 className='text-2xl sm:text-3xl font-bold text-gray-800 flex-1 text-center'>
            Post Your Ad
          </h1>
        </div>

        <form onSubmit={handleSubmit} className='flex flex-col gap-4 sm:gap-6'>
          <input
            type='text'
            name='productName'
            placeholder='Product Name'
            value={product.productName}
            onChange={handleChange}
            className='border border-gray-300 rounded-md p-2 sm:p-3 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
          <input
            type='number'
            name='price'
            placeholder='Price'
            value={product.price}
            onChange={handleChange}
            className='border border-gray-300 rounded-md p-2 sm:p-3 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
          <input
            type='text'
            name='category'
            placeholder='Category'
            value={product.category}
            onChange={handleChange}
            className='border border-gray-300 rounded-md p-2 sm:p-3 focus:outline-none focus:ring-2 focus:ring-blue-500'
          />
          <textarea
            name='description'
            placeholder='Description'
            value={product.description}
            onChange={handleChange}
            className='border border-gray-300 rounded-md p-2 sm:p-3 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500'
          />

          <label className='flex flex-col items-center justify-center gap-2 px-4 py-3 bg-blue-900 text-white rounded-md cursor-pointer hover:bg-blue-700 transition'>
            <span className='text-sm sm:text-base'>Upload Image</span>
            <input type='file' className='hidden' onChange={handleImageUpload} />
          </label>

          {uploading && (
            <p className='text-blue-500 font-medium text-sm sm:text-base'>
              Uploading image...
            </p>
          )}

          <div className='flex gap-3 flex-wrap'>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Uploaded ${i}`}
                className='w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain rounded border'
              />
            ))}
          </div>

          <button
            className={`w-full px-4 py-2 rounded-md font-semibold text-white transition ${
              formValid
                ? 'bg-blue-900 hover:bg-blue-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
            type='submit'
            disabled={!formValid}
          >
            Post New Ad
          </button>
        </form>
      </div>
      <Footer/>
    </div>
  )
}

export default SellPage
