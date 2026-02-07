import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectsCard({image,title,text}) {
  return (
    <div className="px-[50px] py-[131px]">
      <div className='py-[8px]'>
        <h1 className="font-bold text-[#202021] text-[24px] border-b">Projects</h1>
      </div>
      <div className="grid grid-cols-3 gap-4 py-[45px]">
        <Link>
          <div className='pb-[22px]'>
            <img
              className="w-[100%] object-cover"
              src={image}
              alt=""
            />
          </div>
          <div className='pb-[11px]'>
            <h1 className="text-[#202021] font-bold text-[16px] leading-[19px]">
              {title}
            </h1>
          </div>
          <div>
            <p className="text-[12px] leading-[14px] ">
              {text}
            </p>
          </div>
        </Link>
        
      </div>
    </div>
  )
}
