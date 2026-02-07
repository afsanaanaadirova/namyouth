import React, { useState } from 'react'
import ShowMoreText from 'react-show-more-text'
import { useSelector } from 'react-redux'
import { useEffect,useSatete } from 'react'
import { useDispatch } from 'react-redux'
import { getAllNews } from '../../slices/auth'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'
export default function MoreNews({otherId}) {
    const [moreNews, setMoreNews] = useState([]);
    const navigate = useNavigate()
    const {id} = useParams()
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllNews({id})).then((res) => {
        console.log(res?.payload?.news?.data?.news)
        setMoreNews(res?.payload?.news?.data?.news)
    })
  }, [])
  const pass = (id) => {
    navigate(`news/detail/${id}`)
    window.location.reload()
  }

  const newses = moreNews.filter(ss => ss.id !== otherId)
const lastElement = (newses[newses.length-1])
const lastSecondElement = (newses[newses.length-2])
const lastThreedElement = (newses[newses.length-3])

console.log(lastSecondElement)

  return (
    <div className="bg-[#F0F0F0] py-[100px] px-[52px] mt-[254px]">
      <div>
        <div>
          <h1 className="text-[44px] leading-[53px] font-bold">More News</h1>
        </div>
        <div className="flex mt-[49px]">
          {/* {newses.map(more => (
            <div onClick={() => {pass(more.id)}} className="cursor-pointer w-[30%] mr-[37px] border-r-2">
            <div>
              <span className="text-[14px] leading-[17px] text-[#202021]">
                NOVEMBER 2, 2023
              </span>
            </div>
            <div className="mt-[18px]">
              <p className="text-[#000000] text-[21px] leading-[34px] font-bold">
                <ShowMoreText
                  lines={4}
                  more=""
                  less=""
                  className="content-css"
                  anchorClass="show-more-less-clickable"
                  expanded={false}
                  truncatedEndingComponent={'... '}
                >
                  {more?.desc}
                </ShowMoreText>
              </p>
            </div>
          </div>
          ))} */}
          <div onClick={() => pass(lastElement?.id)} className="cursor-pointer w-[30%] mr-[37px] border-r-2">
            <div>
              <span className="text-[14px] leading-[17px] text-[#202021]">
                {lastElement?.create_at}
              </span>
            </div>
            <div className="mt-[18px]">
              <p className="text-[#000000] text-[21px] leading-[34px] font-bold">
                <ShowMoreText
                  /* Default options */
                  lines={4}
                  more=""
                  less=""
                  className="content-css"
                  anchorClass="show-more-less-clickable"
                  expanded={false}
                  truncatedEndingComponent={'... '}
                >
                  {lastElement?.desc}
                </ShowMoreText>
              </p>
            </div>
          </div>
          <div onClick={() => pass(lastSecondElement.id)} className="cursor-pointer w-[30%] mr-[37px] border-r-2">
            <div>
              <span className="text-[14px] leading-[17px] text-[#202021]">
              {lastSecondElement?.create_at}
              </span>
            </div>
            <div className="mt-[18px]">
              <p className="text-[#000000] text-[21px] leading-[34px] font-bold">
                <ShowMoreText
                  /* Default options */
                  lines={4}
                  more=""
                  less=""
                  className="content-css"
                  anchorClass="show-more-less-clickable"
                  expanded={false}
                  truncatedEndingComponent={'... '}
                >
                  {lastSecondElement?.desc}
                </ShowMoreText>
              </p>
            </div>
          </div>

          {lastThreedElement 
          ? <div onClick={() => pass(lastThreedElement?.id)} className="cursor-pointer w-[30%] mr-[37px] border-r-2">
            <div>
              <span className="text-[14px] leading-[17px] text-[#202021]">
                {lastThreedElement?.create_at}
              </span>
            </div>
            <div className="mt-[18px]">
              <p className="text-[#000000] text-[21px] leading-[34px] font-bold">
                <ShowMoreText
                  /* Default options */
                  lines={4}
                  more=""
                  less=""
                  className="content-css"
                  anchorClass="show-more-less-clickable"
                  expanded={false}
                  truncatedEndingComponent={'... '}
                >
                  {lastThreedElement?.desc}
                </ShowMoreText>
              </p>
            </div>
          </div> : ""}
          
        </div>
      </div>
    </div>
  )
}
