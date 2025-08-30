import React from 'react'

const Footer = () => {
  return (
    <div className='bg-amber-600 text-white py-4 text-center'>
      &copy; {new Date().getFullYear()} Wira Coffe. All rights reserved.
    </div>
  )
}

export default Footer