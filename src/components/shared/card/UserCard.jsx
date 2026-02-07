import React from 'react'
import { Link } from 'react-router-dom'
const UserCard = (follower) => {
  const { login, first_name,last_name, avatar,nationality ,id,roles} = follower;
  const url = "https://namyouth.info/storage/";


  return (
    <Link to={`/user/${id}`}>
    <div  className="w-[100%] mt-[20px] md:w-[310px] bg-[#F0F0F0] mx-auto">
      <img className="w-[100%] h-[282px] object-cover" src={url+avatar} alt="" />
      <h4 className=' font-bold text-[24px] pb-[20px] text-[#202021] pt-[16px] px-[14px]'>{first_name + " " +last_name}</h4>
       <div className='flex justify-between pl-[14px] pb-[19px] pr-[8px]'>
        <Link>view role history</Link>
        <span>{nationality}</span>
       </div>
      
    </div>
    </Link>

  )
}

export default UserCard

