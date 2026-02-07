import React,{useState,useEffect} from 'react'
import AboutItem from "../../components/shared/about-item/About-Item"
import { getAbout } from "../../components/slices/auth"
import { useDispatch } from 'react-redux';

export default function About() {
    return (
        <div className='px-[56px] py-[108px] max-[768px]:px-[26px]'>
            <AboutItem className=" pt-[102px] justify-between"/>
        </div>
    )
}
