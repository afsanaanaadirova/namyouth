import React from 'react'
import { useLocation } from 'react-router-dom'
export default function NewsHeader({ title, text,img }) {
  const location = useLocation()
  const locationParse = location.pathname.split('/')

  return (
    <div
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.94902) 0%, rgba(0, 0, 0, 0) 150%),url(${
          location.pathname === '/about'
            ? require('../../.././../assets/images/google2.png')
            : locationParse[1] === 'news'
            ? require('../../.././../assets/images/headerNews.png')
            : location.pathname === '/concept'
            ? require('../../.././../assets/images/headerNews.png')
            : location.pathname === '/timeline'
            ? require('../../.././../assets/images/google2.png')
            : locationParse[1] === 'opportunities'
            ? require('../../.././../assets/images/opp-bg-img.png')
            : ''
           
         || img } ) `,
      }}
      className="h-[85vh] w-[100%] relative bg-no-repeat bg-center	bg-cover"
    >
      <div className="absolute bottom-0 pl-[50px] w-[93%] 2xl:w-[40%] pr-[50px] 2xl:pr-[0] pb-[56px]">
        <div>
          <h1 className="text-white font-bold text-[88px] max-[912px]:text-[44px] leading-[50px] xl:leading-[106px]">
            {location.pathname === '/about'
              ? 'NAM'
              : location.pathname === '/news'
              ? 'News'
              : location.pathname === '/concept'
              ? 'Concept'
              : locationParse[2] === 'job'
              ? 'Job'
              : locationParse[2] === 'internships'
              ? 'Internships'
              : locationParse[2] === 'volunteering'
              ? 'Volunteering'
              : locationParse[2] === 'exchangeprograms'
              ? 'Exchange Programs'
              : locationParse[2] === 'scholarships'
              ? 'Scholarships'
              : locationParse[1] === 'opportunities'
              ? 'Opportunities'
              
              : ''}
            {title}
          </h1>
        </div>
        <div className="mt-[17px]">
          <p className="text-white text-[18px] font-normal">
            {location.pathname === '/about'
              ? 'Lorem About ipsum dolor sit amet, consectetur adipisicing elit. Veniam adipisci ab ducimus porro voluptate commodi.'
              : location.pathname === '/news'
              ? 'Lorem News ipsum dolor sit amet, consectetur adipisicing elit. Veniam adipisci ab ducimus porro voluptate commodi.'
              : location.pathname === '/concept'
              ? 'Lorem Concept News ipsum dolor sit amet, consectetur adipisicing elit. Veniam adipisci ab ducimus porro voluptate commodi.'
              : locationParse[1] === 'opportunities'
              ? ' Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut ero labore et dolore magna aliqua. Ut enim ad minim veni'
              : ''}
            {text}
          </p>
        </div>
      </div>
    </div>
  )
}
