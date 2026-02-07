import React from 'react'
import NewsHeader from './NewsHeader'
import { NavLink } from 'react-router-dom'



export default function Opportunities() {
  const links = [
    { name: 'Job', to: 'job' },
    { name: 'Internships', to: 'internships' },
    { name: 'Volunteering', to: 'volunteering' },
    { name: 'Exchange programs', to: 'exchangeprograms' },
    { name: 'Scholarships', to: 'scholarships' },
  ]

  return (
    <>
      <NewsHeader />
      <div className='py-[33px] px-[25px] md:px-[50px]'>
        <div className="flex justify-between">
        <ul className="text-[#202021]">
          {links.map((link) => (
            <NavLink
              to={link.to}
              key={link.to}
              className={({ isActive }) =>
                isActive
                  ? 'text-[14px] md:text-[18px] mr-[15px] md:mr-[30px] pb-[5px] md:pb-[10px] border-b-2 md:border-b-4 border-[black]'
                  : 'text-[14px] md:text-[18px] mr-[15px] md:mr-[30px] '
              }
            >
              {link.name}
            </NavLink>
          ))}
        </ul>
        </div>
      
      </div>
    </>
  )
}
