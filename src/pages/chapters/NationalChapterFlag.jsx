import React from "react";
import image from "../../assets/images/hr.png";
import SearchInput from "../../components/shared/search/SearchInput"

import { Link } from "react-router-dom";
import { useLocation } from 'react-router-dom'

import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";

import { getChapters } from "../../components/slices/auth";

export default function NationalChapters() {
  const [allChapters, setAllChapters] = useState([]);
  const location = useLocation();
  const dispatch = useDispatch();
  const [countryName,setCountryName] = useState("")
  const url = "https://namyouth.info/storage/"
  var homePage = location.pathname === "/"


  useEffect(() => {
    dispatch(getChapters(countryName)).then(res => {
      console.log(res)
      setAllChapters(res?.payload)
    });
  }, [])
  return (
    <div className="">
      <div className="w-[100%] grid grid-cols-4 px-[50px] gap-10 pb-[270px] max-[768px]:grid-cols-1 max-[768px]:px-[0]  pt-">
        {allChapters?.map((chapters) => (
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
