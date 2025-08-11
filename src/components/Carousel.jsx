import React from 'react'
import left from '../assets/leftArrows.png'
import right from '../assets/rightArrow.png'
import guitar from '../assets/guitar.png'


const Carousel = () => {
  return (

    <>

      <div className="flex items-center justify-center w-full max-w-lg mx-auto bg-white  rounded-lg p-4">
      
      <button className="p-2">
        <img src={left} alt="Previous" className="w-6 h-6" />
      </button>
      <div className="flex flex-col items-center w-full text-center">
        <img
          src={guitar}
          alt="Carousel Item"
          className="w-25 h-25 object-contain"
        />
        <p className="mt-4 text-gray-700">
          Beautiful acoustic guitar, perfect for beginners.
        </p>
      </div>
      <button className="p-2">
        <img src={right}alt="Next" className="w-6 h-6" />
      </button>
    </div>

    </>
    
  )
}

export default Carousel
