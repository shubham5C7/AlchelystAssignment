import React from 'react'

export const Card = ({title,children}) => {
  return (
    <div className='bg-white rounded-xl shadow-sm p-4 w-full'>
        <div className='flex justify-between items-center mb-3'>
          <h2 className='font-semibold'>{title}</h2>
        </div>
    {children}
    </div>
  )
}
