import React from 'react'
import { NavLink } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getChapterForId } from '../../../slices/chapter'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import MapChart from '../../../../MapChart'

export default function ChaptersHeader() {
  const location = useLocation()
  // const { ss: chapter } = useSelector((state => state.chapter))
  const chapterForId = useSelector((state) => state.chapter.chapter)
  const { id } = useParams()
  const userData = JSON.parse(localStorage.getItem('user'))
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getChapterForId({ id: id }))
  }, [])

  const flag = chapterForId?.flag
  return (
    <>
      <MapChart />
      <div
        className={`${
          location.pathname === '/chapters' ? 'hidden' : 'block'
        } px-[50px] mt-[69px]`}
      >
        <div className="flex items-center">
          <div className="w-[72px] h-[52px]">
            <img
              src={`https://namyouth.info/storage/${flag}`}
              alt=""
              className="w-[100%] h-[100%] object-cover"
            />
          </div>
          <div className="ml-[25px]">
            <h1 className="text-[44px] text-[#202021]">{chapterForId?.name}</h1>
          </div>
        </div>
        <div className="py-[24px] border-t border-b border-black mt-[30px]">
          <NavLink
            style={({ isActive }) => ({
              fontWeight: isActive ? '700' : '400',
            })}
            className="pr-[24px] py-[14px]"
            to={`overview/${chapterForId?.id}`}
          >
            Overview
          </NavLink>
          {userData?.roles == '' ? (
            ''
          ) : (
            <NavLink
              style={({ isActive }) => ({
                fontWeight: isActive ? '700' : '400',
              })}
              className="pl-[24px] py-[14px]"
              to={`members/${chapterForId?.id}`}
            >
              Members
            </NavLink>
          )}
        </div>
      </div>
    </>
  )
}
