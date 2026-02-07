import React from 'react'
import NewsHeader from './components/NewsHeader'

export default function NewsLayout({children}) {
  return (
    <div className='font-america'>
    <NewsHeader/>
        {children}
    </div>
  )
}
