import React, { useState, useEffect } from 'react'
import AboutImg from '../../../assets/images/about-1.png'
import { getAbout } from '../../slices/auth'
// import { getCountries } from "../../slices/auth";
import { useDispatch, useSelector } from 'react-redux'

const AboutItem = ({ className }) => {
  const [about, setAbout] = useState([])
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAbout()).then((res) => {
      setAbout(res.payload.about.data.about)
      console.log(res.payload.about.data.about)
    })
  }, [dispatch])

  // console.log(about);
  return (
    <div className={`flex ${className} flex-col item-nth`}>

      {
        about?.map((item)=>
          <div className='flex gap-x-[32px] max-[912px]:flex-col'>
            <img src={`https://namyouth.info/storage/${item.image}`} alt="" className='object-fill w-[652px] h-[545px] max-[768px]:w-[100%] max-[768px]:h-[100%]' />
           <div>
         <h4 className='font-bold text-[42px] leading-[43px] pb-[50px] pt-[60px]  max-[768px]:text-[24px]'>{item.title}</h4>
         <p className='text-[16px] leading-[28px]'>{item.description}</p>
        </div>
        </div>
      )}
    </div>
  )
}

export default AboutItem
