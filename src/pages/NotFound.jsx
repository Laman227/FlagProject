import React from 'react'
import bread from '/download.png'
const NotFound = () => {
  return (
    <div>
        <p className='absolute top-64 text-5xl md:top-96 right-24 md:right-96 md:text-9xl text-orange-400'>4</p>
        <img className='relative' src={bread} alt="notfound" />
        <p className='absolute top-64 text-5xl md:top-96 left-24 md:left-96 md:text-9xl text-orange-400'>4</p>
    </div>
  )
}

export default NotFound