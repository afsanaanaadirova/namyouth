import React from 'react'
import NewsHeader from './components/NewsHeader'

const AboutLayout = ({children}) => {
    return (
        <div className='font-america'>
        <NewsHeader/>
            {children}
        </div>
      )
}

export default AboutLayout



