import React from 'react'
import { Link } from 'react-router-dom'
import RegisterButton from '../../../register/register__button/RegisterButton'
import { useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getMemberProfile, logout } from '../../../../slices/auth'
import { useDispatch } from 'react-redux'
import axios from 'axios'
import { useState } from 'react'
import { APIRoutes } from '../../../../../core/api/routes'
import { IoIosArrowDown } from 'react-icons/io'
import './navbar.css'

function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = React.useState(null)

  React.useEffect(() => {
    let lastScrollY = window.pageYOffset

    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset
      const direction = scrollY > lastScrollY ? 'down' : 'up'
      if (
        direction !== scrollDirection &&
        (scrollY - lastScrollY > 5 || scrollY - lastScrollY < -5)
      ) {
        setScrollDirection(direction)
      }
      lastScrollY = scrollY > 0 ? scrollY : 0
    }
    window.addEventListener('scroll', updateScrollDirection) // add event listener
    return () => {
      window.removeEventListener('scroll', updateScrollDirection) // clean up
    }
  }, [scrollDirection])

  return scrollDirection
}

export default function Navbar({ openMenu, setOpenMenu }) {
  const scrollDirection = useScrollDirection()

  const location = useLocation()
  const [open, setOpen] = useState(false)
  const locationParse = location.pathname.split('/')
  const navigate = useNavigate()

  const actionDrop = () => {
    setOpen((open) => !open)
  }

  const actionAllDrop = () => {
    actionDrop()
    setOpenMenu(false)
  }
  const color =
    locationParse[1] === 'chapters' ||
    locationParse[1] === 'contact' ||
    locationParse[1] === 'faq'
      ? 'text-[white] lg:text-black'
      : 'text-white'
  const opacity =
    locationParse[1] === 'chapters' ||
    locationParse[1] === 'contact' ||
    locationParse[1] === 'faq'
      ? 'opacity-[1]'
      : 'opacity-[0.71]'
  const hover =
    locationParse[1] === 'chapters' ||
    locationParse[1] === 'contact' ||
    locationParse[1] === 'faq'
      ? ''
      : 'hover:text-[#F0F0F0]'

  const dispatch = useDispatch()

  const logOut = () => {
    axios
      .get(APIRoutes.logout, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          // "Authorization": `Bearer ${token}`
        },
      })
      .then((res) => {
        console.log(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
    setOpenMenu(false)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    localStorage.removeItem('id')
    dispatch(logout())
  }
  const topNav = [
    { to: '/faq', name: 'Faq', onClick: () => setOpenMenu(false) },
    { to: '/policies', name: 'Policies', onClick: () => setOpenMenu(false) },
    { to: '/contact', name: 'Contacts', onClick: () => setOpenMenu(false) },
    localStorage.getItem('token')
      ? { to: '/login', name: 'Log out', onClick: logOut }
      : { to: '/login', name: 'Log in', onClick: () => setOpenMenu(false) },
  ]
  // const bottomNav = [
  //   { to: '/about', name: 'About' },
  //   { to: '/chapters', name: 'National Chapters', },
  //   { to: '/opportunities', name: 'Opportunities', },
  //   { to: '/projects', name: 'Projects', },
  //   { to: '/media', name: 'Media', },
  //   { to: '/calendar', name: 'Calendar', },
  // ]

  const dropdownLocationColor =
    locationParse[1] === 'chapters' ? 'text-white' : 'text-white'

  return (
    <nav
      className={`bg-black lg:bg-transparent lg:flex justify-end items-center fixed top-[79px] lg:top-0 lg:right-0 h-screen lg:h-auto lg:relative w-[100%] px-[25px] lg:px-0 ${
        !openMenu ? 'right-[-100%] ' : 'right-0 '
      } transition-all duration-500`}
    >
      <div className="overflow-y-auto lg:overflow-y-visible xl:overflow-y-visible h-[540px] lg:h-auto xl:h-[auto]">
        <div className="block lg:flex justify-end relative">
          <ul className="pb-[13px]">
            {topNav.map((link) => (
              <Link
                onClick={link.onClick}
                to={link.to}
                key={link.to}
                className={`font-normal mt-2 lg:mt-0 text-[18px] lg:text-[11px] xl:text-[14px] block lg:inline ml-0 lg:ml-[30px] hover:opacity-[1] ${hover} ${color} ${opacity}`}
              >
                {link.name}
              </Link>
            ))}
          </ul>
          <div
            className={`h-[1px] w-[70%] ${
              locationParse[1] === 'chapters' ||
              locationParse[1] === 'contact' ||
              locationParse[1] === 'faq'
                ? 'bg-black'
                : 'bg-[white]'
            }  opacity-[0.25] absolute lg:right-0 bottom-0`}
          ></div>
        </div>

        <div>
          <div className="block lg:flex justify-end ">
            <ul className="py-[14.5px] block lg:flex">
              {/* {bottomNav.map(link => (
                                <Link to={link.to} key={link.to}  className={`uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] block lg:inline ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}>{link.name}</Link>
                ))} */}
              <li
                className={`dropdown block lg:flex xl:block uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}
              >
                <span
                  className="cursor-default uppercase flex items-center"
                  to={''}
                >
                  About <IoIosArrowDown className={`ml-[5px]`} />
                </span>
                {/* <div className="py-[0px]"> */}
                <ul
                  className={`dropdown-content top-[25px]`}
                  aria-label="submenu"
                >
                  <li
                    onClick={actionAllDrop}
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'/concept'}>Concept</Link>
                  </li>
                  <li
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'/timeline'}>
                      Timeline
                    </Link>
                  </li>
                  <li
                    onClick={actionAllDrop}
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'/about'}>
                      Non-Aligned Movement
                    </Link>
                  </li>
                  <li
                    onClick={actionAllDrop}
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'board'}>Board</Link>
                  </li>
                  <li
                    onClick={actionAllDrop}
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'secretariat'}>Secretariat</Link>
                  </li>
                </ul>
                {/* </div> */}
              </li>
              <li>
                <Link
                  to={'/chapters'}
                  onClick={() => setOpenMenu(false)}
                  className={`uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] block lg:inline ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}
                >
                  National Chapters
                </Link>
              </li>
              <li
                className={`dropdown block lg:flex xl:block uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}
              >
                <span
                  className="cursor-default uppercase flex items-center"
                  to={''}
                >
                  Opportunities <IoIosArrowDown className={`ml-[5px]`} />
                </span>
                {/* <div className="py-[0px]"> */}
                <ul
                  className={`dropdown-content top-[25px]`}
                  aria-label="submenu"
                >
                  {/* <li className={`py-[5px] text-[14px] ${dropdownLocationColor}`}>
                      <Link to={''}>Projects</Link>
                    </li> */}
                  <li
                    
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'opportunities/job'}>Job/Internship</Link>
                  </li>
                  <li
                    
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'opportunities/volunteering'}>Volunteering</Link>
                  </li>
                  <li
                    
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'opportunities/exchangeprograms'}>Exchange programs</Link>
                  </li>
                  <li
                    
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'opportunities/scholarships'}>Scholarships</Link>
                  </li>
                  <li
                    
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={'opportunities/internships'}>International events</Link>
                  </li>
                </ul>
                {/* </div> */}
              </li>
              <li>
                <Link
                  to={'/projects'}
                  onClick={() => setOpenMenu(false)}
                  className={`uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] block lg:inline ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}
                >
                  Projects
                </Link>
              </li>
              <li
                className={`dropdown block lg:flex xl:block uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}
              >
                <span className="cursor-default uppercase" onClick={actionDrop}>
                  Media <IoIosArrowDown className="ml-[5px]" />
                </span>
                <ul
                  className={`dropdown-content top-[25px]`}
                  aria-label="submenu"
                >
                  <li
                    onClick={actionAllDrop}
                    className={`py-[5px] text-[14px] ${dropdownLocationColor}`}
                  >
                    <Link onClick={() => dispatch()} to={''}>Blog</Link>
                  </li>
                  <li
                    onClick={actionAllDrop}
                    className={`py-[5px] text-[14px] ${dropdownLocationColor} `}
                  >
                    <Link onClick={() => dispatch()} to={'/news'}>News</Link>
                  </li>
                  {/* <li className={`py-[5px] text-[14px] ${dropdownLocationColor}`}>
                      <Link to={''}>Projects</Link>
                    </li> */}
                </ul>
                {/* </div> */}
              </li>
              <li>
                <Link
                  to={'/calendar'}
                  onClick={() => setOpenMenu(false)}
                  className={`uppercase mt-4 lg:mt-0 text-[20px] lg:text-[13px] xl:text-[16px] block lg:inline ml-0 lg:ml-[13px] xl:ml-[22px] ${hover} ${color} ${opacity}`}
                >
                  Calendar
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="block lg:hidden">
          <RegisterButton setOpenMenu={setOpenMenu} />
        </div>
      </div>
      <div className="hidden lg:block">
        <RegisterButton setOpenMenu={setOpenMenu} />
      </div>
    </nav>
  )
}
