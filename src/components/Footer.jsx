const Footer = () => {
  return (
    <footer className='bg-gray-900 text-white py-6 mt-10'>
      <div className='max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center'>
        <p className='text-sm'>&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
        <div className='flex gap-4 mt-4 sm:mt-0'>
          <a href='#' className='hover:text-gray-400'>About</a>
          <a href='#' className='hover:text-gray-400'>Contact</a>
          <a href='#' className='hover:text-gray-400'>Privacy Policy</a>
        </div>
      </div>
    </footer>
  )
}
export default Footer
