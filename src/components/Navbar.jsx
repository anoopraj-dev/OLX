import olx from '../assets/olx.png'
import lens from '../assets/lens.png'
import arrow from '../assets/arrow.png'
import search from '../assets/search.png'
import Login from './Login'
import {  useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import UserModal from './UserModal'
import ProfilePicture from './ProfilePicture'
import { useNavigate } from 'react-router-dom'
import { useSearch } from '../contexts/SearchContext'


const Navbar = () => {

  const [popUp, setPopUp] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userModal, setUserModal] = useState(false);
  
  
  const {setSearchQuery} = useSearch();
  
  const navigate = useNavigate()
  const { user } = useAuth()

  
  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
  }

  return (
    <>
      <nav className="flex items-center justify-evenly bg-slate-100 shadow-sm p-4 gap-4 flex-wrap md:flex-nowrap">
        <div className="flex-shrink-0">
          <img src={olx} alt="Logo" className="w-11 h-9" />
        </div>

        <div className="hidden md:flex border-2 border-black p-2 bg-white rounded items-center max-w-xs flex-shrink-0">
          <img src={lens} alt="Location Icon" className="w-5 h-4" />
          <input placeholder="Location" className="ml-3 outline-none w-full text-base" />
          <img src={arrow} alt="Dropdown arrow" className="w-6 h-5 cursor-pointer" />
        </div>

        <div className="hidden md:flex items-center border-2 border-black bg-white rounded flex-grow min-w-[250px] max-w-2xl h-10 md:h-12 px-3">
          <input
            type="text"
            placeholder="Find Cars, Mobile phones and more"
            className="ml-3 w-full outline-none text-sm md:text-base" onChange={handleSearch}
          />
          <img src={search} alt="Search icon" className="w-5 h-5 md:w-6 md:h-6 cursor-pointer" />
        </div>

        <div className="hidden md:flex items-center gap-6 whitespace-nowrap">
          <div className=" items-center cursor-pointer hidden md:flex ">
            <h1 className="font-semibold text-base">ENGLISH</h1>
            <img src={arrow} alt="Dropdown" className="w-6 h-6 ml-1" />
          </div>
          {user ? (
            <>
              <div onClick={() => setUserModal(!userModal)} className="relative w-10">
                <ProfilePicture user={user} />
              </div>

              {
              userModal && (
                <div className="absolute top-16 right-48">
                  <UserModal user={user} />
                </div>
              )}
            </>
          ) : (
            <div
              onClick={() => setPopUp(true)}
              className="cursor-pointer underline underline-offset-2 text-lg font-bold"
            >
              Login
            </div>
          )}
          <div
            className="w-28 flex justify-center items-center cursor-pointer rounded-full border border-yellow-500 p-2"
            onClick={() => (user ? navigate('/sell') : setPopUp(true) && <Login />)}
          >
            <h1 className="font-bold text-lg text-center">+SELL</h1>
          </div>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden ml-auto focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg
            className="w-8 h-8 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg p-4 space-y-6">
          <div className="flex border-2 border-black w-full p-2 rounded items-center">
            <img src={lens} className="w-5 h-4" alt="location icon" />
            <input placeholder="Location" className="ml-3 outline-none w-full text-base" />
            <img src={arrow} className="w-6 h-5 cursor-pointer" alt="arrow" />
          </div>
          <div className="flex items-center border-2 border-black bg-white rounded w-full h-10 px-3">
            <input
              type="text"
              placeholder="Find Cars, Mobile phones and more"
              className="ml-3 w-full outline-none text-sm"
            />
            <img src={search} alt="Search icon" className="w-5 h-5 cursor-pointer" />
          </div>
          {user && (
            <div className="flex items-center justify-between p-2 border rounded relative">
              <ProfilePicture user={user} />
              <div onClick={() => setUserModal(!userModal)} className="ml-2 cursor-pointer">
                <h1 className="font-semibold">My Account</h1>
              </div>
              {userModal && (
                <div className="absolute top-12 left-0 w-full z-10">
                  <UserModal user />
                </div>
              )}
            </div>
          )}
          {!user && (
            <div
              onClick={() => {
                setPopUp(true)
                setMenuOpen(false)
              }}
              className="cursor-pointer underline underline-offset-2 text-lg font-bold whitespace-nowrap"
            >
              Login
            </div>
          )}
          <div className="w-full flex justify-center items-center cursor-pointer rounded-full border border-yellow-500 p-3">
            <h1 className="font-bold text-lg text-center mx-5">+SELL</h1>
          </div>
        </div>
      )}
      {popUp && <Login popUp={popUp} setPopUp={setPopUp} />}
    </>
  )
}

export default Navbar
