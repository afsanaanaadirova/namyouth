import React from 'react'
import NewsHeader from '../../components/layout/public/components/NewsHeader'
import MainProjectsCard from '../../components/shared/card/MainProjectsCard'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { APIRoutes } from '../../core/api/routes'
import { useSelector } from 'react-redux'
import { Oval } from 'react-loader-spinner'
import { useMemo } from 'react'
export default function Projects() {
  const { id } = useParams()
  const projects = useSelector((state) => state.projects.projects)
  const [projectDetail, setProjectDetail] = useState({})
  useEffect(() => {
    axios.get(`${APIRoutes.project}/${id}`).then((res) => {
      setProjectDetail(res.data.data.project)
    })
  }, [id])

  const otherCards = useMemo(
    () => projects.filter(items => items.id !== projectDetail.id)
  ,[projectDetail,projects])
 

  const getRandomIndices = (max, count) => {
    const indices = []

    while (indices.length < count) {
      const randomIndex = Math.floor(Math.random() * max)
      if (!indices.includes(randomIndex)) {
        indices.push(randomIndex)
      }
    }

    return indices
  }

  useEffect(() => {
    const max = otherCards.length; // Maximum value for random index
    const count = 2; // Number of random indices to generate

    const randomIndices = getRandomIndices(max, count);
    console.log(randomIndices);

    // Additional logic or side effects can be performed here

  }, [otherCards.length]); 

  return (
    <div>
      {!projects ? <div className='w-[100%] h-[100vh] bg-black text-white text-[44px] flex justify-center items-center'>
         <Oval
            height={80}
            width={80}
            color="#F0E661"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
            ariaLabel="oval-loading"
            secondaryColor="#F0E661"
            strokeWidth={2}
            strokeWidthSecondary={2}
          />
        </div>: 
      <>
      <NewsHeader
        img={`${process.env.REACT_APP_DEV_API_URL}/storage/${projectDetail.cover}`}
        title={'Projects'}
        text={
          'incididunt ut ero labore et dolore magna aliqua. Ut enim ad minim veniam, quis incididunt ut ero labore et dolore magna aliqua. Ut enim ad minim veniam, quis '
        }
      />

      <div className="w-[65%] mx-auto py-[124px]">
        <div className="pb-[24px]">
          <p className="text-[38px] leading-[46px] ">{projectDetail.title}</p>
        </div>
        <div>
          <div></div>
          <div
            className="text-[18px] leading-[22px] text-[#202021]"
            dangerouslySetInnerHTML={{
              __html: projectDetail.description,
            }}
          ></div>
        </div>
      </div>
      <div className="px-[50px]">
        <div className="py-[43px] border-t border-[#F0F0F0]">
          <h1 className="text-[38px] text-[#202021] leading-[46px] ">
            More Projects
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-[238px]">
          {/* {otherCards.length > 0 &&
            randomIndices.map((index) => (
              <>
                <MainProjectsCard
                cardId={otherCards[index].id}
                  image={`${process.env.REACT_APP_DEV_API_URL}storage/${otherCards[index].cover}`}
                  text={otherCards[index].title}
                />
              </>
            ))} */}
        </div>
      </div>
      </>}
      
    </div>
  )
}
