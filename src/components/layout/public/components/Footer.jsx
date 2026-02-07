import React,{useState,useEffect} from 'react'
import {
  FaFacebookF as Facebook,
  FaInstagram as Instagram,
  FaYoutube as Youtube,
  FaLinkedinIn as Linkedin,
  FaTelegramPlane as Telegram,
} from 'react-icons/fa'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { getSettings } from "../../../slices/auth";
import { useDispatch } from "react-redux";


const Footer = () => {
  const location = useLocation()
  const [item,setItem]=useState([])
  const dispatch = useDispatch();

  const url = "https://namyouth.info/storage/"
    useEffect(() => {
      dispatch(getSettings()).then((res) => {
        setItem(res?.payload?.settings?.data?.settings ?? []);
      });
    }, [dispatch]);

    
    const facebookLink = item?.find(x => x.key === "site.facebook_url")?.value 
    const instagramLink = item?.find(x => x.key === "site.instagram_url")?.value 
    const youtubeLink = item?.find(x => x.key === "site.youtube_url")?.value 
    const linkedinLink = item?.find(x => x.key === "site.linkedin_url")?.value
    const telegramLink = item?.find(x => x.key === "site.telegram_url")?.value 

    const footerLogo =item?.find(x => x.key === "site.footer_logo")?.value
    

  const locationParse = location.pathname.split('/')

  return (
    <>
      {location.pathname === '/login' ||
      location.pathname === '/forgotPassword' ||
      locationParse[1] === 'email' ||
      location.pathname === '/resetPassword' ? null : (
        <div className="font-america">
          <div className="bg-[#F0E661] px-[50px] lg:max-w-[100%] md:max-w-[100%] sm:max-w-[100%]">
            <div className="grid grid-cols-1 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 py-[80px] relative">
              <div>
                <span className="font-bold text-[28px] max-[768px]:text-[16px]">
                  Subscribe to updates about <br />
                  NAM Youths work around the world
                </span>
                <p className="pt-[35px] text-[18px] max-[768px]:text-[14px] max-[768px]:pb-[14px] max-[768px]:pt-[16px]">
                {item?.find(x => x.key === "site.subscribe_text")?.value}
                </p>
              </div>
              <div className="lg:absolute right-0 top-[25%]">
                <h3 className="text-[24px] leading-7 font-bold pb-[20px]">
                  Join Newsletter
                </h3>
                <div className="max-[768px]:flex">
                  <input
                    className="max-[768px]:w-[74%] max-[768px]:p-[10px] placeholder:text-[#202021] lg:w-[433px] md:w-[80%] sm:w-[64%] p-[21px] text-[#202021] border-[#202021] border border-solid bg-transparent"
                    type="text"
                    placeholder="Enter email"
                  />
                  <button className="max-[768px]:w-[82px] max-[768px]:h-[58px] max-[768px]:text-[14px] bg-[#202021] w-[104px] h-[68px] text-[18px] font-bold text-[#FFFFFF]">
                    SEND
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#202021] text-[#ffffff]">
            <div className="px-[50px] grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1  pt-[97px]">
              <div className="border-[#707070] border-b-[1px] border-solid">
                <h3 className="uppercase text-[20px] leading-6 font-bold ">
                  About Organization
                </h3>

                <ul className="pt-[40px] text-base">
                  <li className="pb-3 text-[16px]">
                    <Link to={'/chapters'}> National Chapters</Link>
                  </li>
                  <li className="pb-3 text-[16px]"><Link to={"/concept"}>Concept</Link></li>
                  <li className="pb-3 text-[16px]"><Link to={"/timeline"}>Timeline</Link></li>
                  <li className="pb-3 text-[16px]">
                    <Link to={""}>Non-Aligned Movement</Link>
                  </li>
                  <li className="pb-3 text-[16px]"><Link to={""}>Board</Link></li>
                  <li className="pb-3 text-[16px]"><Link to={""}>Secretariat</Link></li>
                </ul>
              </div>
              <div className="border-[#707070] border-b-[1px] border-solid">
                <h3 className="uppercase text-[20px] leading-6 font-bold">
                  Learn More
                </h3>

                <ul className="pt-[40px] text-base">
                  <li className="pb-3 text-[16px]">
                    <Link to={''}>Blog</Link>
                  </li>
                  <li className="pb-3 text-[16px]">
                    <Link to={'/news'}>News</Link>
                  </li>

                  <li className="pb-3 text-[16px]">
                    <Link to={''}>Projects</Link>
                  </li>
                  <li className="pb-3 text-[16px]">
                    <Link to={''}>Job/Internship</Link>
                  </li>
                  <li className="pb-3 text-[16px]">
                    <Link to={''}>Exchange programs</Link>
                  </li>
                  <li className="pb-3 text-[16px]">
                    <Link to={''}>Scholarships</Link>
                  </li>
                  <li className="pb-3 text-[16px]">
                    <Link to={''}>Internaitonal events</Link>
                  </li>
                </ul>
              </div>
              <div className="border-[#707070] border-b-[1px] border-solid">
                <h3 className="uppercase text-[20px] leading-6 font-bold">
                  Recources
                </h3>

                <ul className="pt-[40px] text-base">
                  <li className="pb-3">Calendar</li>
                  <li className="pb-3"><Link to={'/faq'}>FAQ</Link></li>
                  <li className="pb-3">Policies</li>
                  <li className="pb-3"><Link to={'/contact'}>Contact</Link></li>
                </ul>
              </div>

              <div className="grid grid-flow-row auto-rows-max relative border-[#707070] border-b-[1px] border-solid">
                <img
                  className="pb-[70px]"
                  src={url + footerLogo}
                  alt=""
                />
                <span className="pb-[18px]"> {item?.find(x => x.key === "site.contact_phone")?.value }</span>
                <span className="pb-[18px]"> {item?.find(x => x.key === "site.contact_email")?.value }</span>
                <span className="pb-[18px]">
                  Lorem ipsum dolor sit, amet consectetur
                </span>

                {/* <div className="mt-10">
              <select className="text-black" name="" id="">
                <option>English</option>
                <option>English</option>
              </select>
            </div> */}

                <div className="mt-8 py-[90px]">
                  <ul className="flex">
                    <li className="pr-[30px]">
                    <Link to={facebookLink}><Facebook /></Link>
                    </li>
                    <li className="pr-[30px]">
                    <Link to={instagramLink}><Instagram /></Link>
                    </li>
                    <li className="pr-[30px]">
                    <Link to={youtubeLink}><Youtube /></Link>
                    </li>
                    <li className="pr-[30px]">
                    <Link to={linkedinLink}><Linkedin /></Link>
                    </li>
                    <li className="pr-[30px]">
                    <Link to={telegramLink}><Telegram /></Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-rows-1 py-[30px]">
                <span>@2022 NAM YOUTH. All Rights reserved</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Footer
