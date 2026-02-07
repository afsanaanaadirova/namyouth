import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import '../news/style.css'
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper'

import { AiFillLike } from 'react-icons/ai'
import { AiFillDislike } from 'react-icons/ai'
import { BsEyeFill } from 'react-icons/bs'

import { Link } from 'react-router-dom'
import { getAllNews } from '../../components/slices/auth'

import { useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'

import Box from '@mui/material/Box'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import ShowMoreText from "react-show-more-text";
import { useNavigate } from 'react-router-dom'

import NewsSlider from './NewsSlider'
import './date.css'
import LazyImage from '../../components/lazyLoad/LazyImage'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
export default function NewsMain() {
  
  const [allNews, setAllNews] = useState([]);
  const [topData, setTopData] = useState({});
  
  const [dates, setDates] = useState([]);
  const [topImages, setTopImages] = useState([]);
  const [day, setDay] = useState('')
  const [month, setMonth] = useState('')
  const [year, setYear] = useState('')
  const [title, setTitle] = useState("");
  const dispatch = useDispatch()
  const navigate = useNavigate();

  const [next, setNext] = useState(3);



  useEffect(() => {
    if(allNews){
      setTopData(allNews[allNews.length - 1])
    }
  }, [allNews]);
  
  // useEffect(() => {
  //   for (let i = 0; i < allNews.length; i++) {
  //     dates.push(allNews[i].created_at)
  //   }
  //   console.log(dates)
  // }, [allNews]);

//   const originalDates = dates;
// const formattedDates = originalDates.map(dateString => {
//   const dateObject = new Date(dateString);
//   const year = dateObject.getFullYear();
//   const month = ("0" + (dateObject.getMonth() + 1)).slice(-2);
//   const day = ("0" + dateObject.getDate()).slice(-2);
//   return `${year}-${month}-${day}`;
// });
// console.log(formattedDates);

  const handleChangeDay = (event) => {
    setDay(event.target.value)
  }
  const handleChangeMonth = (event) => {
    setMonth(event.target.value)
  }
  const handleChangeYear = (event) => {
    setYear(event.target.value)
  }

  let years = [
    2022,2023,2024
  ]
  const months = [
    { id: 1, name: "January" },
    { id: 2, name: "February" },
    { id: 3, name: "March" },
    { id: 4, name: "April" },
    { id: 5, name: "May" },
    { id: 6, name: "June" },
    { id: 7, name: "July" },
    { id: 8, name: "August" },
    { id: 9, name: "September" },
    { id: 10, name: "October" },
    { id: 11, name: "November" },
    { id: 12, name: "December" }
  ];
  let monthOfDays = [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
  ]

  useEffect(() => {
    dispatch(getAllNews({year:year,month:month,day:day,title:title})).then((res) => {
      setAllNews(res?.payload?.news?.data?.news)
      
    })
  }, [dispatch])

  useEffect(() => {
    allNews.forEach((newsImage) => (
      (setTopImages(JSON.parse(newsImage.images)))
    ))
  }, [allNews]);

  // Filter news
  const filterNews = () => {
        dispatch(getAllNews({year:year,month:month,day:day,title:title})).then((res) => {
      console.log(res?.payload?.news?.data?.news)
      setAllNews(res?.payload?.news?.data?.news)
      
    })
  }
  
  const handleMoreImage = () => {
    setNext(next + 3);
  };
  return (
    <>
    {!allNews ? <div className="h-[100vh] bg-black text-white text-[50px] text-center flex items-center justify-center">Loading...</div>  :
    <div className="w-[93%] mx-auto mt-[85px]">
    <div className="block md:flex items-center" id="topDates">
      <div className="relative w-[100%] xl:w-[30%]">
        <input
          type="text"
          className="block w-full px-3 py-4 bg-[#F0F0F0] border border-[#F0F0F0] text-sm shadow-sm placeholder-[black] focus:outline-none focus:border-[#F0F0F0] focus:ring-1 focus:ring-[#F0F0F0]"
          placeholder="Search key word"
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="submit"
          onClick={filterNews}
          className="absolute top-0 right-0 px-2.5 py-4 text-sm font-medium text-black "
        >
          <svg
            aria-hidden="true"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
          <span className="sr-only">Search</span>
        </button>
      </div>
      <div className="flex border w-[100%]">
        <Box sx={{ minWidth: 120 }}>
          <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
            <InputLabel
              id="demo-simple-select-filled-label"
              style={{ color: 'gray' }}
            >
              Day
            </InputLabel>
            <Select
              disableUnderline
              labelId="demo-simple-select-filled-label"
              id="demo-simple-select-filled"
              value={day}
              onChange={handleChangeDay}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {monthOfDays.map((day) => (
                <MenuItem key={day} value={day}>{day}</MenuItem>
              ))}
              {/* <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem> */}
            </Select>
          </FormControl>
        </Box>
        <Box sx={{ minWidth: 120 }}>
          <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
            <InputLabel
              id="demo-simple-select-filled-label"
              style={{ color: 'gray' }}
            >
              Month
            </InputLabel>
            <Select
              disableUnderline
              labelId="demo-simple-select-filled-label"
              id="demo-simple-select-filled"
              value={month}
              onChange={handleChangeMonth}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {months.map(month => (
                <MenuItem key={month.id} value={month.id}>{month.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box sx={{ minWidth: 120 }}>
          <FormControl variant="filled" sx={{ m: 1, minWidth: 120 }}>
            <InputLabel
              id="demo-simple-select-filled-label"
              style={{ color: 'gray' }}
            >
              Year
            </InputLabel>
            <Select
              disableUnderline
              labelId="demo-simple-select-filled-label"
              id="demo-simple-select-filled"
              value={year}
              onChange={handleChangeYear}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {years.map(year => (
              <MenuItem key={year} value={year}>{year}</MenuItem>

              ))}
             
            </Select>
          </FormControl>
        </Box>
      </div>
    </div>

    <div className="py-[50px] 2xl:py-[0] mt-[50px]">
      <h1 className="text-[#202021] text-[44px] font-bold leading-[53px]">
        News
      </h1>
    </div>
    <div className='mt-[50px]'>
      <Swiper
        navigation={{
          prevEl: '.swiper-button-prev',
          nextEl: '.swiper-button-next',
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Navigation, Pagination]}
      >
        {topData && topImages.map(pic => (
          <SwiperSlide key={pic}>
          <div className="w-[80%] mx-auto" >
          {<LazyImage src={`https://namyouth.info/storage/${pic}`} width={"100%"} height={"100%"} cover={"cover"}/> || <Skeleton/>}

            {/* <img
              src={`https://namyouth.info/storage/${pic}`}
              alt=""
              className="w-[100%]"
            /> */}
          </div>
        </SwiperSlide>
        ))}
        
        
        <div className="swiper-button-prev"></div>
        <div className="swiper-button-next"></div>
      </Swiper>
    </div>
    <div className="mt-[74px]">
      <div className="w-[100%] 2xl:w-[50%]">
        <h1 className="text-[#202021] text-[36px] font-black	 leading-[48px]">
          {topData && topData.title }
        </h1>
      </div>
      <div className="mt-[19px]">
        <p className="text-[#000] text-[18px] leading-[28px]">
          {topData && topData.desc}
        </p>
      </div>
      <div className="flex justify-between border w-[100%] 2xl:w-[500px] mt-[43px] px-[26px] py-[15px]">
        <div className="flex">
          <div className="flex items-center mr-[16px] 2xl:mr-[32px]">
            <AiFillLike className="text-[20px] 2xl:text-[25px]" />
            <span className="ml-[8px]">10</span>
          </div>
          <div className="flex items-center mr-[16px] 2xl:mr-[32px]">
            <AiFillDislike className="text-[20px] 2xl:text-[25px]" />
            <span className="ml-[8px]">0</span>
          </div>
          <div className="flex items-center mr-[16px] 2xl:mr-[32px]">
            <BsEyeFill className="text-[20px] 2xl:text-[25px]" />
            <span className="ml-[8px]">15</span>
          </div>
        </div>
        <div className="flex">
          <h1 className="text-[14px] 2xl:text-[18px]">
            November 2, 2023 <span>11:30</span>
          </h1>
        </div>
      </div>
      {/* Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[100px] mt-[117px] pb-[123px]">
        {/* One item */}
        {allNews?.slice(0, next)?.map(item => (
          <div onClick={() => navigate(`detail/${item?.id}`)} key={item?.id} className="w-[100%] cursor-pointer mr-0 mb-[99px] lg:mr-[80px] xl:mr-[80px] 2xl:mr-[100px] lg:mx-0 md:mr-[10px]">
          <div className="w-[100%] h-[230px] bg-[gray]">
            {<LazyImage src={`https://namyouth.info/storage/${item?.cover_image}`} width={"100%"} height={"100%"} cover={"cover"}/> || <Skeleton/>}
            {/* <img
              className="w-[100%] h-[100%] object-cover"
              src={`https://namyouth.info/storage/${item.cover_image}`}
              alt=""
            /> */}
          </div>
          <div className="mt-[24px]">
          <div className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">

            <ShowMoreText
              /* Default options */
              lines={2}
              more=""
              less=""
              className="content-css"
              anchorClass="show-more-less-clickable"
              expanded={false}
              width={400}
              truncatedEndingComponent={"... "}
          >            

              {item?.title}

              </ShowMoreText>
              </div>
              <div className="mb-3 font-normal text-gray-700 dark:text-gray-400">

            <ShowMoreText
              /* Default options */
              lines={2}
              more=""
              less=""
              className="content-css"
              anchorClass="show-more-less-clickable"
              expanded={false}
              width={400}
              truncatedEndingComponent={"... "}
          >
              {item?.desc}

              </ShowMoreText>
              </div>

            
          </div>
          <div className="flex items-center justify-between border mt-[43px] px-[16px] py-[8px]">
            <div className="flex">
              <div className="flex items-center mr-[32px] lg:mr-[10px] 2xl:mr-[32px]">
                <AiFillLike className="text-[18px]" />
                <span className="ml-[4px]">10</span>
              </div>
              <div className="flex items-center mr-[32px] lg:mr-[10px] 2xl:mr-[32px]">
                <AiFillDislike className="text-[18px]" />
                <span className="ml-[4px]">0</span>
              </div>
              <div className="flex items-center mr-[32px] lg:mr-[10px] 2xl:mr-[32px]">
                <BsEyeFill className="text-[18px]" />
                <span className="ml-[4px]">15</span>
              </div>
            </div>
            <div className="flex flex-wrap">
              <h1 className="text-[14px] lg:[10px] 2xl:[14px]">
                {item?.created_at}
              </h1>
            </div>
          </div>
        </div>
        ))}
        
      </div>
      {next < allNews?.length && (
        <div className='flex justify-center pb-[137px]'>
          <button
          className="mt-4 bg-[#202021] text-[white] py-[25px] px-[52px] font-bold hover:bg-[white] hover:text-[black] border border-[black] ease-in duration-100"
          onClick={handleMoreImage}
        >
          Load more
        </button>
        </div>
      )}
    </div>
  </div>
  }
  </>
  )
}
