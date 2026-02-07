import React from "react";
import image from "../../assets/images/hr.png";
import SearchInput from "../../components/shared/search/SearchInput"

import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom'

import { getChapters } from "../../components/slices/auth";
import MapChart from "../../MapChart";
export default function NationalChapters() {
  const [allChapters, setAllChapters] = useState([]);
  const [countryName, setCountryName] = useState([]);
  const location = useLocation();
  
  const dispatch = useDispatch();
  var homePage = location.pathname === "/"
  const url = "https://namyouth.info/storage/"

  useEffect(() => {
    dispatch(getChapters({countryName})).then(res => {
      setAllChapters(res.payload)
    });
  }, [countryName])
  const searchDynamic = async (e) => {
    e.preventDefault()
    if(e.target.value.trim()==""){
      dispatch(getChapters({countryName})).then(res => {
        setAllChapters(res.payload)
      });
    }
    else{
      const filter = allChapters.filter(chapter => chapter.name.trim().toLowerCase().includes(e.target.value.trim().toLowerCase()));
    setAllChapters(filter)
    }
  };
  return (
    <div className="">
      <div className="px-[50px] pt-[90px]  ">
        <h1 className="text-[44px] font-bold leading-[53px] pb-[35px]">
          National Chapters
        </h1>
        <div className="flex border border-black mb-[70px]">
          <SearchInput placeholder='Search by country name' handleSearch={(e) => searchDynamic(e)}  />
        </div>
      </div>
      <div className="w-[100%] grid grid-cols-4 px-[50px] gap-10 pb-[270px] max-[768px]:grid-cols-1 max-[768px]:px-[0]  pt-">
        {allChapters.map((chapters) => (
          
          <div className="flex items-center" key={chapters?.id}>
            <img
              className=" object-cover w-[72px] h-[52px]"
              src={url + chapters?.flag}
              alt=""

            />
            
            <Link  to={homePage ? `chapters/overview/${chapters?.id}` : `overview/${chapters?.id}`} className="pl-[20px]">{chapters?.name}</Link>
          </div>
        ))}
      
      </div>
    </div>
  )
};
