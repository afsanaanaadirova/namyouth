import React, { memo, useEffect, useState } from 'react'

import {
  ZoomableGroup,
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps'
import { getChapters } from './components/slices/auth'
import { styled } from '@mui/system'
import { useDispatch, useSelector } from 'react-redux'
import Tooltip from '@mui/material/Tooltip'
import { AiOutlineRight } from 'react-icons/ai'
import { Link } from 'react-router-dom'
import SearchInput from './components/shared/search/SearchInput'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import 'react-tabs/style/react-tabs.css'
import { useLocation } from 'react-router-dom'
import { getChapterForId } from './components/slices/chapter'
import { useParams } from 'react-router-dom'
import { FaAngleRight } from 'react-icons/fa'

const MapChart = () => {
  const { id } = useParams()

  const [activeCountry, setActiveCountry] = useState(null)
  const [chaptersMembers, setChaptersMembers] = useState([])
  const [countryData, setCountryData] = useState(null)
  const [countryName, setCountryName] = useState('')
  const [selectedTab, setSelectedTab] = useState(0)
  const dispatch = useDispatch()
  const location = useLocation()

  const url = 'https://namyouth.info/storage/'
  var homePage = location.pathname === '/'

  useEffect(() => {
    dispatch(getChapters(countryName)).then((res) => {
      setChaptersMembers(res?.payload)
    })
  }, [dispatch])
  const TextOnlyTooltip = styled(Tooltip)({
    arrow: {
      color: '#fff',
    },
    tooltip: {
      color: '#fff',
      backgroundColor: 'transparent',
    },
  })

  const searchDynamic = (e) => {
    e.preventDefault()
    if (e.target.value.trim() == '') {
      dispatch(getChapters(countryName)).then((res) => {
        setChaptersMembers(res?.payload)
      })
    } else {
      const filter = [
        ...chaptersMembers.filter((chapter) =>
          chapter.name
            .trim()
            .toLowerCase()
            .includes(e.target.value.trim().toLowerCase()),
        ),
      ]
      setChaptersMembers(filter)
    }
  }
  console.log(chaptersMembers)
  const path = location.pathname.split('/')
  const salamPaths = path.filter((p) => p.startsWith('chapters'))
  return (
    <div>
      <Tabs onSelect={(index) => setSelectedTab(index)}>
        {salamPaths[0] == 'chapters' ? (
          ''
        ) : (
          <TabList>
            <div className="flex border border-[black] mb-[30px] mt-[28px] absolute w-[100%] max-[768px]:relative">
              <Tab>
                {' '}
                <div className="border-r border-black bg-[#F0F0F0]">
                  <button className="px-[26px] py-[18px] text-[black] text-[18px] uppercase font-bold max-[768px]:lowercase max-[768px]:px-[12px] max-[768px]:text-[12px] max-[768px]:pt-[12px]">
                    Map
                  </button>
                </div>
              </Tab>
              <Tab>
                <div className="border-r border-black bg-[#F0F0F0]">
                  <button className="px-[26px] py-[18px] text-[18px] text-[black] font-bold  max-[768px]:px-[12px] max-[768px]:text-[12px] max-[768px]:pt-[12px]">
                    List
                  </button>
                </div>
              </Tab>
              <SearchInput
                className="max-[768px]:py-[9px] max-[768px]:px-[10px]"
                bg="bg-[#F0F0F0]"
                placeholder="Search by country name"
                handleSearch={(e) => searchDynamic(e)}
                SearchClick={searchDynamic}
              />
            </div>
          </TabList>
        )}
        <TabPanel>
          <div className="test-map">
            <ComposableMap>
              <Geographies geography="/features.json">
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const data = chaptersMembers?.find(
                      (d) => d.name === geo.properties.name,
                    )
                    const isCurrentCountry = activeCountry === data?.name
                    return (
                      <React.Fragment key={geo.rsmKey}>
                        <TextOnlyTooltip
                          className="tooltip1"
                          arrow
                          title={
                            <div className="tooltip-main arrow_box">
                              <div className="tooltip">
                                {data?.flag && (
                                  <img
                                    src={`https://namyouth.info/storage/${data?.flag}`}
                                    className="testT"
                                  />
                                )}
                                <span>{data?.name || geo.properties.name}</span>
                              </div>
                              <div className="see-more">
                                {location.pathname === '/' ? (
                                  <Link
                                    to={`chapters/overview/${data?.id}`}
                                    className="text-[18px] text-[#343434] max-[768px]:text-[12px] flex items-center gap-x-[8px]"
                                    onClick={() =>
                                      dispatch(
                                        getChapterForId({
                                          id: data?.id,
                                        }).then((res) => console.log(res)),
                                      )
                                    }
                                  >
                                    See More <FaAngleRight />
                                  </Link>
                                ) : (
                                  <Link
                                    to={`overview/${data?.id}`}
                                    className="text-[18px] text-[#343434] max-[768px]:text-[12px] flex items-center gap-x-[8px]"
                                    onClick={() =>
                                      dispatch(
                                        getChapterForId({
                                          id: data?.id,
                                        }).then((res) => console.log(res)),
                                      )
                                    }
                                  >
                                    See More <FaAngleRight />
                                  </Link>
                                )}
                              </div>
                            </div>
                          }
                          open={isCurrentCountry}
                        >
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            onClick={() => {
                              setCountryData(data)
                              setActiveCountry(`${data?.name}`)
                            }}
                            style={{
                              default: {
                                fill: data == undefined ? '#ffff' : '#F0E661',
                                stroke: data == undefined ? '#F0F0F0' : '',
                                strokeWidth: data == undefined ? '1.3' : '1.3',
                                outline: 'none',
                              },
                              hover: {
                                fill: data == undefined ? '#ffff' : '#F0E661',
                                outline: 'none',
                                stroke: data == undefined ? '#0d99ff' : '',
                                strokeWidth: data == undefined ? '1.3' : '1.3',
                              },
                              pressed: {
                                fill: data == undefined ? '#ffff' : '#000',
                                stroke: data == undefined ? '#ffff' : '#000',
                                strokeWidth: data == undefined ? '1.3' : '1.3',
                                outline: 'none',
                              },
                            }}
                          />
                        </TextOnlyTooltip>
                      </React.Fragment>
                    )
                  })
                }
              </Geographies>
            </ComposableMap>
          </div>
        </TabPanel>
        <TabPanel>
          <div className="w-[100%] grid grid-cols-4 px-[50px] gap-10 pb-[270px] max-[768px]:grid-cols-1 max-[768px]:px-[0]  pt-">
            {
              chaptersMembers.length != 0 ? chaptersMembers?.map((chapters) =>(
                <div className="flex items-center" key={chapters?.id}>
                 
                  <img
                    className=" object-cover w-[72px] h-[52px]"
                    src={url + chapters?.flag}
                    alt=""
                  />
                  <Link
                    to={
                      homePage
                        ? `chapters/overview/${chapters?.id}`
                        : `overview/${chapters?.id}`
                    }
                    className="pl-[20px]"
                  >
                    {chapters?.name}
                  </Link>
                </div> 
              ))  : <h4>Not found information</h4>
            }
         
            
          </div>
        </TabPanel>
      </Tabs>
    </div>
  )
}

export default memo(MapChart)
