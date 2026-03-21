import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-red-500 flex justify-center'>
      <div className='bg-amber-200 flex justify-center items-center max-w-[80vw] px-8 py-5 rounded-full'>

        <img loading="eager" src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg" alt="" className="nav-desktop-logo h-5 mr-8" __cpp="1"></img>

        <ul className='flex gap-7'>
            <li>Products</li>
            <li>Templates</li>
            <li>Marketplace</li>
            <li>Learn</li>
            <li>Pricing</li>
        </ul>

        <div>
            <button className='bg-gray-100 '>Log in</button>
            <button className='bg-green-950 text-white'>Sign up free</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
