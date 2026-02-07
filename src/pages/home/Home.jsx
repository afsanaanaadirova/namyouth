import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { ImQuotesRight } from 'react-icons/im'
import { FaAngleRight } from 'react-icons/fa'
import { Pagination } from 'swiper'
import 'swiper/css'
import 'swiper/css/pagination'
import './Home.css'
import MapChart from '../../MapChart'
import { getSettings } from '../../components/slices/auth'
import { getTestimonials } from '../../components/slices/auth'
import SocialMedia from '../../components/layout/public/components/socialMedia/SocialMedia'
import { useDispatch } from 'react-redux'
import ShortNews from '../../components/shared/newsShort/ShortNews'
import { Oval } from 'react-loader-spinner'

const Home = () => {
  const [item, setItem] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const dispatch = useDispatch()
  const url = 'https://namyouth.info/storage/'


  useEffect(() => {
    dispatch(getSettings()).then((res) => {
      setItem(res?.payload?.settings?.data?.settings)
    })
  }, [dispatch])

  useEffect(() => {
    dispatch(getTestimonials()).then((res) => {
      setTestimonials(res?.payload?.settings?.data?.testimonials)
    })
  }, [dispatch])


  const ourMissionImage =item?.find((x) => x.key === 'site.our_mission_image')?.value
      
  const becomePartImage = item?.find((x) => x.key === 'site.become_part_image')?.value
    console.log(item)

  return (
    <>
      {!item[0] ? (
        <div className="h-[100vh] bg-[black] flex justify-center items-center text-white text-[44px]">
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
        </div>
      ) : (
        <div>
          <main>
            <div
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.94902) 0%, rgba(0, 0, 0, 0) 150%),url(${require('../../assets/images/google2.png')})`,
              }}
              className="transition-all duration-500 h-[100vh] w-[100%] bg-no-repeat bg-center	 bg-cover relative"
            ></div>
            <div className="absolute top-[58%] translate-y-[-50%] left-[1.25rem] sm:left-[3.125rem] w-[auto] sm:w-[55%]">
               <h1 className="text-[30px] leading-[40px] sm:text-[64px] text-white sm:leading-[86px] ">
               {item && item?.find(
                 (x) => x.key === 'site.main_page_title',
                 )?.value
                } 
              </h1>          
            </div>
          </main>
          <section className="bg-[#F0F0F0] pt-[6.625rem] px-[50px] max-[768px]:px-[18px]">
            <div className="relative">
              <div className="flex md:justify-between max-[768px]:flex-col">
                <div className="md:w-[50%] w-full">
                  <h1 className="font-bold md:text-[44px] text-[22px] text-[#202021] max-[768px]:pb-[15px]">
                    National Chapters
                  </h1>
                </div>
                <div className="md:w-[50%] w-full">
                  <p className="text-[18px] leading-[26px]">
                    {item && item?.find(
                          (x) => x.key === 'site.main_page_chapter_text',
                        )?.value
                      }
                  </p>
                </div>
              </div>
              <MapChart />
            </div>
          </section>
          <section className="h-[100vh] bg-[#202021] relative flex flex-col justify-center max-[768px]:h-[100%]">
            <div className=" flex justify-between items-center px-[50px] max-[968px]:flex-col max-[768px]:px-[38px] max-[768px]:py-[16px]">
              <div className="w-[30%] max-[968px]:w-[100%]">
                <div>
                  <h5 className="font-bold text-[44px] leading-[65px] text-[#FFFFFF]">
                     {item && item?.find(
                              (x) => x.key === 'site.who_we_are_title',
                            )?.value
                          }
                   </h5>       
                </div>
                <div className='pb-[22px] pt-[37px]'>
                  <p className="text-[white] text-[18px] leading-[30px] font-normal max-[768px]:text-[14px] max-[768px]:leading-[24px]">
                      {item && item?.find(
                              (x) => x.key === 'site.who_we_are_text',
                            )?.value
                          }
                  </p>
                </div>
                <div className="mt-[22px]">
                  <Link
                    to={'/about'}
                    className="text-[white]  border-b-2 border-white py-[10px]"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
              <div className="flex max-[768px]:flex-col">
                <div>
                  <img
                    className="h-[100%] max-[768px]:w-[100%] "
                    src={require('../../assets/images/Konferencija_Pokreta_nesvrstanih_1961._godine.png')}
                    alt=""
                  />
                </div>
                <div className="ml-[54px] max-[768px]:ml-[0] max-[768px]:mt-[10px]">
                  <div className="bg-[#F0E661] h-[172px] w-[310px] max-[768px]:w-[100%] max-[768px]:h-auto">
                    <div className="px-[20px] py-[23px]">
                      <h1 className="text-[18px] text-[#202021] font-bold">
                        {item&& item?.find(
                              (x) => x.key === 'site.short_history_1_title',
                            )?.value
                          }
                      </h1>
                      <p className="text-[14px] mt-[20px]">
                        {item &&item?.find(
                              (x) => x.key === 'site.short_history_1_text',
                            )?.value
                          }
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#ED5B5D] h-[172px] w-[310px] max-[768px]:w-[100%] max-[768px]:h-[100%] mt-[30px] max-[768px]:mt-[8px]">
                    <div className="px-[20px] py-[23px]">
                      <h1 className="text-[18px] text-[#202021] font-bold	">
                        {item && item?.find(
                              (x) => x.key === 'site.short_history_2_title',
                            )?.value
                          }
                      </h1>
                      <p className="text-[14px] mt-[20px]">
                        {item && item?.find(
                              (x) => x.key === 'site.short_history_2_text',
                            )?.value
                         }
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="lg:flex md:px-[26px] justify-between items-center bg-[#F0F0F0] py-[221px] max-[1024px]:px-[22px]">
            <h4 className=" font-bold text-[44px] leading-[65px] text-[#202021] pl-[52px] max-[1024px]:pl-[0] max-[768px]:text-[34px]">
              Our Mission
            </h4>
            <p className="text-[24px] leading-[36px] text-[#202021] max-[1024px]:w-[100%] w-[538px]  max-[1024px]:text-[17px] max-[1024px]:leading-[26px] max-[1024px]:pb-[14px]">
                {item && item?.find(
                   (x) => x.key === 'site.our_mission_text',
                  )?.value
                }
            </p>
            {ourMissionImage && (
              <img
                src={url + ourMissionImage}
                alt=""
                className="pr-[52px] max-[1024px]:pr-[0] max-[1024px]:w-[100%]"
              />
            )}
          </section>
          <section className="px-[50px] py-[170px]  max-[768px]:px-[26px]">
            <div className="sm:flex items-center pb-[70px] max-[768px]:pb-[30px]">
              <h4 className="text-[44px] font-bold max-[768px]:text-[20px] max-[768px]:pb-[10px]">
                Find Opportunities
              </h4>
              <p className=" text-[18px] max-[768px]:text-[13px] pl-[290px]">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor <br /> incididunt ut ero labore et dolore magna
                aliqua. Ut enim ad minim veniam,
              </p>
            </div>
            <div className="flex max-[992px]:flex-col items-center justify-between">
              <img
                className="w-[768px] h-[422px] max-[992px]:w-[100%] max-[992px]:h-[100%] "
                src={require('../../assets/images/Jugensprechstunde.png')}
                alt=""
              />
              <ul className="w-[430px] max-[992px]:w-[100%] max-[992px]:ml-[0]">
                <li className=" group/item group/edit text-[18px] text-[#202021] border-[#202021] border-b-[1px] border-solid py-[15px]">
                  <Link className="flex justify-between items-center group-hover/edit:cursor-pointer  ">
                    Job/Internships
                    <FaAngleRight className="invisible group-hover/item:visible" />
                  </Link>
                </li>
                <li className=" group/item group/edit text-[18px] text-[#202021] border-[#202021] border-b-[1px] border-solid py-[15px]">
                  <Link className="flex justify-between items-center group-hover/edit:cursor-pointer  ">
                    Volunteering
                    <FaAngleRight className="invisible group-hover/item:visible" />
                  </Link>
                </li>
                <li className=" group/item group/edit text-[18px] text-[#202021] border-[#202021] border-b-[1px] border-solid py-[15px]">
                  <Link className="flex justify-between items-center group-hover/edit:cursor-pointer  ">
                    Exchange programs
                    <FaAngleRight className="invisible group-hover/item:visible" />
                  </Link>
                </li>
                <li className=" group/item group/edit text-[18px] text-[#202021] border-[#202021] border-b-[1px] border-solid py-[15px]">
                  <Link className="flex justify-between items-center group-hover/edit:cursor-pointer  ">
                    Scholarships
                    <FaAngleRight className="invisible group-hover/item:visible" />
                  </Link>
                </li>
                <li className=" group/item group/edit text-[18px] text-[#202021] border-[#202021] border-b-[1px] border-solid py-[15px]">
                  <Link className="flex justify-between items-center group-hover/edit:cursor-pointer  ">
                    Upcoming Events
                    <FaAngleRight className="invisible group-hover/item:visible" />
                  </Link>
                </li>
              </ul>
            </div>
          </section>
          <section className="md:flex md:flex-wrap md:gap-[33px] md:px-[52px] justify-between bg-[#9ACA77] py-[122px] max-[768px]:px-[30px] max-[768px]:flex-col max-[768px]:items-center ">
            <div className="max-[768px]:pl-[0]">
              <h4 className="text-[44px] leading-[65px] text-[#202021] pb-[51px] max-[768px]:text-[32px] max-[768px]:leading-[48px]">
                Become part of{' '}
                <span className=" text-[#202021] font-bold block">
                  NAM Youth
                </span>
              </h4>
              <button className="bg-[#202021] text-[#FFFFFF] text-[18px] uppercase tracking-wide py-[23px] px-[28px]">
                Become a member
              </button>
            </div>
            <p className="font-bold text-[18px] leading-[26px] text-[#202021] w-[308px] max-[768px]:w-[100%] max-[768px]:py-[20px]">
              {item && item?.find((x) => x.key === 'site.become_part_text')?.value}
            </p>
            {becomePartImage && (
              <img
                src={url + becomePartImage}
                alt=""
                className="pr-[52px] max-[768px]:pr-[0]"
              />
            )}
          </section>

          {/* News */}
          <ShortNews />

          <div className="px-[50px] max-[768px]:px-[26px]">
            <SocialMedia />
          </div>

          <section className="bg-[#F0F0F0] text-[#202021]">
            <div className="px-[50px] py-[6.68rem]">
              <div className="flex justify-between items-center max-[768px]:flex-col">
                <div>
                  <h1 className="font-bold md:text-[44px] text-[30px] md:pb-[0] pb-[20px]">
                    Our numbers
                  </h1>
                </div>
                <div className="md:w-[35%] w-full ">
                  <p className="text-[18px] leading-[26px]">
                    {item && item?.find((x) => x.key === 'site.our_numbers_text')
                          ?.value}
                  </p>
                </div>
              </div>
              <div className="mt-[62px] flex max-[768px]:flex-col">
                <div className="relative w-[30%]  max-[768px]:w-full max-[768px]:ml-[0] group overflow-hidden h-[300px] pb-[30px] border-b-[1px] border-gray-500 ml-[31px]">
                  <div className="absolute transition-[0.6s] bottom-[-35%] group-hover:bottom-[0%] max-[768px]:static">
                    <div className="flex">
                      <h1 className="font-bold text-[72px] ">
                        {item && item?.find((x) => x.key === 'site.our_numbers_1')
                              ?.value}
                      </h1>
                      {/* <span className="text-[49px] ml-[11px] font-bold">+</span> test */}
                    </div>
                    <div className="">
                      <h1 className="font-bold text-[19px]">
                        {item && item?.find(
                              (x) => x.key === 'site.our_numbers_1_title',
                            )?.value}
                      </h1>
                    </div>
                    <div className="pt-[20px] pb-[31px] max-[768px]:pb-[116px]">
                      <p className="text-[19px] leading-[24px]">
                        {item && item?.find(
                              (x) => x.key === 'site.our_numbers_1_text',
                            )?.value}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative w-[30%] max-[768px]:w-full  max-[768px]:ml-[0] group overflow-hidden h-[300px] pb-[30px] border-b-[1px] border-gray-500 ml-[31px]">
                  <div className="absolute transition-[0.6s] bottom-[-35%] group-hover:bottom-[0%] max-[768px]:static">
                    <div className="flex">
                      <h1 className="font-bold text-[72px] ">
                        {item && item?.find((x) => x.key === 'site.our_numbers_2')
                              ?.value}
                      </h1>
                      {/* <span className="text-[49px] ml-[11px] font-bold">+</span> */}
                    </div>
                    <div className="">
                      <h1 className="font-bold text-[19px]">
                        {item && item?.find(
                              (x) => x.key === 'site.our_numbers_2_title',
                            )?.value}
                      </h1>
                    </div>
                    <div className="pt-[20px] pb-[31px] max-[768px]:pb-[116px]">
                      <p className="text-[19px] leading-[24px]">
                        {item && item?.find(
                              (x) => x.key === 'site.our_numbers_2_text',
                            )?.value}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative w-[30%] max-[768px]:w-full  max-[768px]:ml-[0] group overflow-hidden h-[300px] pb-[30px] border-b-[1px] border-gray-500 ml-[31px]">
                  <div className="absolute transition-[0.6s] bottom-[-35%] group-hover:bottom-[0%] max-[768px]:static">
                    <div className="flex">
                      <h1 className="font-bold text-[72px] ">
                        { item && item?.find((x) => x.key === 'site.our_numbers_3')?.value}
                      </h1>
                      {/* <span className="text-[49px] ml-[11px] font-bold">+</span> */}
                    </div>
                    <div className="">
                      <h1 className="font-bold text-[19px]">
                        { item && item?.find(
                              (x) => x.key === 'site.our_numbers_3_title',
                            )?.value}
                      </h1>
                    </div>
                    <div className="pt-[20px] pb-[31px] max-[768px]:pb-[116px]">
                      <p className="text-[19px] leading-[24px]">
                        { item && item?.find(
                              (x) => x.key === 'site.our_numbers_3_text',
                            )?.value}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="pl-[50px] pb-[250px] testimonials-swiper">
            <div className="md:flex justify-between items-center pt-[170px] pb-[54px] pr-[50px]">
              <h3 className="text-[44px] leading-[65px] text-[#202021] pr-[91px] font-bold max-[768px]:text-[34px]">
                Testimonials
              </h3>
              <p className="font-normal text-[18px]  max-[768px]:pr-[0] max-[768px]:pt-[20px] max-[768px]:pb-[20px] leading-[26px] text-[#202021] md:pl-[91px] pr-[52px]">
                {item?.find((x) => x.key === 'site.testimonial_text')?.value}
              </p>
              {/* <BecomeButton className="w-[25%]" bgcolor="#F0E661" txtcolor="#202021" text="BECOME A MEMBER" px="28px" py="23px" txtsize="18px" /> */}
              <button className="bg-[#F0E661] font-bold leading-[23px] text-[#202021] text-[18px] uppercase tracking-wide py-[23px] px-[28px] md:w-2/6 max-[768px]:text-[15px]">
                Become a member
              </button>
            </div>
            <Swiper
              slidesPerView={'auto'}
              spaceBetween={32}
              pagination={{
                clickable: true,
              }}
              modules={[Pagination]}
              className="mySwiper w-full h-full "
            >
              {testimonials.length > 0
                ? testimonials?.map((item) => (
                    <SwiperSlide className="text-center bg-[#fff] text-[18px]  max-[768px]:flex-col" key={item.id}>
                      <div className="photo">
                        <img
                          src={url + item.image}
                          alt=""
                          className="w-full h-full block object-cover "
                        />
                      </div>
                      <div className="info flex flex-col items-baseline bg-[#F0F0F0] pt-[62px] pr-[42px] pl-[55px] w-[610px] max-[768px]:w-[100%] max-[768px]:pr-[0] max-[768px]:pl-[0]">
                        <ImQuotesRight className="w-[70px] h-[60px]" />
                        <p className="max-[768px]:text-[18px] max-[768px]:leading-[22px]  pt-[32px] pb-[31px] text-[28px] leading-[42px] text-[#202021] font-normal text-left">
                          {item && item.description}
                        </p>
                        <div className="text-left">
                          <h6 className="text-[24px] leading-[29px] text-[#202021] font-bold">
                            {item && item.name_surname}
                          </h6>
                          <span className="font-normal text-[14px] leading-[17px] text-[#202021] uppercase">
                            {item && item.country.name}
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))
                : []}
            </Swiper>
          </section>
        </div>
      )}
    </>
  )
}

export default Home
