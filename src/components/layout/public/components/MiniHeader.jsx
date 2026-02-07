import React from 'react'
import { RiFacebookFill, RiInstagramFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'

export default function MiniHeader({bgImage,name,surname,personImg,duty,specialty}) {
  return (
    <div
      className="bg-no-repeat bg-center bg-cover"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div
        className="h-[100%] pt-[120px] pb-[20px]"
        style={{
          backgroundColor: 'rgba(32, 32, 33, 0.8)',
        }}
      >
        <div className="flex justify-between items-center h-[100%] px-[50px]">
          <div>
            <h1 className="text-[40px] font-bold text-white">{name} {surname}</h1>
            <span className="text-[18px] text-white font-bold mt-[17px]">
              {duty}
            </span>
          </div>
          <div className="h-[260px] w-[260px] rounded-full border-8 border-[white]">
            <img
              src={personImg}
              alt=""
              className="w-[100%] h-[100%] object-cover rounded-full"
            />
          </div>
        </div>
        <div className='flex justify-between px-[50px] mt-[67px]'>
          <div>
            <h1 className='text-white text-[18px] '>{specialty}</h1>
          </div>
          <div>
            <Link to={''}>
              <RiFacebookFill className="text-[18px] text-[white]" />
            </Link>
            <Link to={''}>
              <RiInstagramFill className="text-[18px] ml-[15px] text-[white]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
