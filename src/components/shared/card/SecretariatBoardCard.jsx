import React from 'react'
import { RiFacebookFill, RiInstagramFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'


export default function SecretariatBoardCard() {
  return (
    <Link>
      <div className='mb-[8px] overflow-hidden object-center'>
        <img src={require("../../../assets/images/board-pic.png")} alt=""  className='hover:scale-125 transform transition object-cover w-[100%]'/>
      </div>
      <div>
        <h1 className='text-[#202021] py-[14px] font-bold'>Name Surname</h1>
        <p>Lorem ipsum dolor</p>
      </div>
      <div className='mt-[13px]'>
        <Link to={''}><RiFacebookFill className='text-[18px] text-[#353B48] hover:text-[black]'/></Link>
        <Link to={''}><RiInstagramFill className='text-[18px] ml-[15px] text-[#353B48] hover:text-black'/></Link>
      </div>
    </Link>
  )
}
