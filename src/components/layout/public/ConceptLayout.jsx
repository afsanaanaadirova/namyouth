import React from 'react'
import NewsHeader from './components/NewsHeader'

const ConceptLayout = ({children}) => {
    return (
        <div className='font-america'>
        <NewsHeader/>
            {children}
        </div>
      )
}

export default ConceptLayout



