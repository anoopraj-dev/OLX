import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../Firebase/firebase'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

export default function UserProfile() {
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const navigate = useNavigate()

  const fetchProducts = async () => {
    const q = query(collection(db, 'products'), where('seller', '==', user.displayName))
    const snap = await getDocs(q)
    setProducts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })))
  }

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'products', id))
    setProducts(products.filter(p => p.id !== id))
  }

  const handleEdit = (id) => {
    navigate(`/edit-product/${id}`)
  }

  useEffect(() => {
    if (user) fetchProducts()
  }, [user])

  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar/>
      <div className='flex-1 max-w-4xl mx-auto p-6 w-full'>
        <div className='flex items-center gap-4 mb-6'>
          <img src={user.photoURL} alt='profile' className='w-20 h-20 rounded-full' />
          <div>
            <h1 className='text-2xl font-bold'>{user.displayName}</h1>
            <p className='text-gray-500'>{user.email}</p>
          </div>
        </div>
        <h2 className='text-xl font-semibold mb-4'>My Listings</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          {products.map(p => (
            <div key={p.id} className='border rounded-lg overflow-hidden shadow'>
              <img src={p.images?.[0]} alt={p.productName} className='w-full h-40 object-contain' />
              <div className='p-4'>
                <h3 className='font-semibold'>{p.productName}</h3>
                <p className='text-gray-500 text-sm'>₹{p.price}</p>
                <p className='text-gray-500 text-sm'>Category: {p.category}</p>
                <div className='flex justify-between mt-4'>
                  <button 
                    onClick={() => handleEdit(p.id)} 
                    className='px-3 py-1 bg-blue-500 text-white rounded'
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(p.id)} 
                    className='px-3 py-1 bg-red-500 text-white rounded'
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {products.length === 0 && (
            <p className='text-gray-500 col-span-full text-center'>No products uploaded yet.</p>
          )}
        </div>
      </div>
      <Footer/>
    </div>
  )
}
