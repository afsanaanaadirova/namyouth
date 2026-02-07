import React from 'react'
import { Link } from 'react-router-dom'

export default function MainProjectsCard({text,image}) {
  return (
    <>
      <Link
        className="relative h-[40vh]"
        style={{
          backgroundImage: `url(${image})`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition:'center',
          backgroundSize:'cover'
        }}
      >
        <div className='absolute bottom-0 py-[18px] md:py-[24px] px-[16px] md:px-[20px] w-[100%]' style={{background: "rgba(32, 32, 33, 0.8)"}}>
          <h1 className='text-[#F0F0F0] text-[18px] md:text-[24px] font-bold leading-[29px] '>{text}</h1>
        </div>
      </Link>
    </>
  )
}
