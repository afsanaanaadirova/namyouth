import React from 'react'
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component'
import 'react-vertical-timeline-component/style.min.css'
import './timeline.css'
import { getTimeline } from '../../components/slices/auth'
import { useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
export default function Timeline() {
  const [timeLine, setTimeLine] = useState([])
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getTimeline()).then((res) => {
      setTimeLine(res?.payload?.data?.timelines)
    })
  }, [dispatch])

  return (
    <div className="py-[8rem]">
      <VerticalTimeline>
        {timeLine.map((item) => (
          <VerticalTimelineElement
            //   className="vertical-timeline-element--work"
            //   contentStyle={{ background: 'rgb(33, 150, 243)', color: '#fff' }}
            //   contentArrowStyle={{ borderRight: '7px solid  rgb(33, 150, 243)' }}
            date={item.year}
            dateClassName={`text-[44px] ${item?.id % 2 === 0 ? "pr-[100px]" : "pl-0 xl:pl-[100px]"}`}
            textClassName={'text-[#202021]'}
            className="pb-[80px]"
            key={item?.id}
          >
            <div className="w-[100%]">
              <div className={`h-[1px] w-[45px] xl:w-[110px] bg-[gray] absolute ${item?.id % 2 ===0 ?"left-[-40px] xl:left-[-35.5%]" : "left-[-40px] xl:left-[113.5%]" } top-[50px] xl:top-[18%] `}></div>

              <img
                className="w-[100%] h-[184px] object-cover"
                src={`https://namyouth.info/storage/${item?.image}`}
                alt=""
                
              />
              <div
                className={`${
                  item?.id % 2 === 0 ? 'left-[-120%]' : 'right-0 xl:right-[-133%] top-[30%]'
                } xl:absolute top-[23%] w-[90%]`}
              >
                <p>{item.description}</p>
              </div>
            </div>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>

      {/* <div class="flex flex-wrap">
        {timeLine.map((item) => (
          <div class="flex w-full">
            <div class="w-1/3 p-6">
              <img
                className="w-[100%] h-[100%] object-cover"
                src={`https://namyouth.info/storage/${item.image}`}
                alt=""
              />
            </div>
            <div class="w-2/3 p-6">
              <h3 class="text-xl font-bold">Date 1</h3>
              <p>Text description of the first timeline item.</p>
            </div>
          </div>
        ))}
      </div> */}
    </div>
  )
}
