import { createBrowserRouter } from 'react-router-dom'
import React from 'react'
import App from '../App'
// import Home from "../pages/home/Home";
import About from '../../src/pages/about/About'
import MyCabinetEdit from '../pages/myCabinet/MyCabinetEdit'
import MyCabinetUserSearch from '../pages/myCabinet/MyCabinetUserSearch'
// import NationalChapters from "../pages/chapters/NationalChapters";
import Login from '../components/layout/login/Login'
import ForgotPassword from '../components/layout/forgotPassword/ForgotPassword'
import ResetPassword from '../components/layout/resetPassword/ResetPassword'
import Register from '../components/layout/register/Register'
// import MyCabinetLayout from "../pages/myCabinet/MyCabinetLayout";
import MyCabinetView from '../pages/myCabinet/MyCabinetView'
import MyCabinetRoleHistory from '../pages/myCabinet/MyCabinetRoleHistory'
import CountryNameMembers from '../pages/chapters/CountryNameMembers'
import CountryNameOverview from '../pages/chapters/CountryNameOverview'
import NationalChaptersLayout from '../pages/chapters/NationalChaptersLayout'
import EmailVerify from '../components/layout/Verify/Verify'
import NewsLayout from '../pages/news/NewsLayout'
import NewsMain from '../pages/news/NewsMain'
import NewsDetail from '../pages/news/NewsDetail'
import Contact from '../pages/contact/Contact'

import UserLayout from '../pages/user/UserLayout'
import ViewAnotherUser from '../components/shared/view/ViewAnother'
import AboutLayout from '../pages/about/AboutLayout'
import TimelineLayout from '../pages/timeline/TimelineLayout'
import Timeline from '../pages/timeline/Timeline'
import ConceptLayout from '../pages/concept/ConceptLayout'
import Concept from '../pages/concept/Concept'

import LoginRouteCheck from '../LoginRouteCheck'
import RegisterRouteCheck from '../RegisterRouteCheck'
import PrivateRoute from '../PrivateRoute'
import Fag from '../pages/fag/Fag'
import RoleHistoryAnother from '../components/shared/role-history/RoleHistoryAnother'

import Opportunities from '../pages/opportunites/Opportunities'
import Job from '../pages/opportunites/Job'
import Internship from '../pages/opportunites/Internship'
import Volunteering from '../pages/opportunites/Volunteering'
import ExchangePrograms from '../pages/opportunites/ExchangePrograms'
import Scholarships from '../pages/opportunites/Scholarships'
import JobDetail from '../pages/opportunites/JobDetail'
import InternShipDetail from '../pages/opportunites/InternShipDetail'
import VolunteeringDetail from '../pages/opportunites/VolunteeringDetail'
import ExchangeProgramsDetail from '../pages/opportunites/ExchangeProgramsDetail'
import ScholarShipsDetail from '../pages/opportunites/ScholarShipsDetail'
import { Oval } from 'react-loader-spinner'
import Secretariat from '../pages/secretariat/Secretariat'
import SecretariatDetail from '../pages/secretariat/SecretariatDetail'
import Board from '../pages/board/Board'
import BoardDetail from "../pages/board/BoardDetail"
import ProjectsDetail from '../pages/projects/ProjectsDetail'
import Projects from '../pages/projects/Projects'

const LazyHome = React.lazy(() => import('../pages/home/Home.jsx'))
const MyCabinetLayoutLazy = React.lazy(() =>
  import('../pages/myCabinet/MyCabinetLayout'),
)

let routes = [
  {
    element: <App />,
    path: '/',
    children: [
      {
        element: (
          <React.Suspense
            fallback={
              <div className="h-[100vh] bg-black flex justify-center items-center text-center text-[44px]">
                {' '}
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
            }
          >
            <LazyHome />{' '}
          </React.Suspense>
        ),
        path: '/',
      },
      {
        element: <NationalChaptersLayout />,
        path: 'chapters/',
        children: [
          {
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                path: 'overview/:id',
                element: <CountryNameOverview />,
              },
            ],
          },
          {
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                path: 'members/:id',
                element: <CountryNameMembers />,
              },
            ],
          },
        ],
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            path: 'myCabinet',
            element: (
              <React.Suspense fallback={<div>loading ...</div>}>
                <MyCabinetLayoutLazy />
              </React.Suspense>
            ),
            children: [
              {
                index: true,
                path: 'view',
                element: <MyCabinetView />,
              },
              {
                index: true,
                path: 'userSearch',
                element: <MyCabinetUserSearch />,
              },
              {
                index: true,
                path: 'edit',
                element: <MyCabinetEdit />,
              },
              {
                index: true,
                path: 'roleHistory',
                element: <MyCabinetRoleHistory />,
              },
            ],
          },
        ],
      },
      {
        element: <Opportunities />,
        path: 'opportunities',
        children: [
          {
            element: <Job />,
            path: 'job',
          },
          {
            element: <JobDetail />,
            path: 'job/:id',
          },
          {
            element: <Internship />,
            path: 'internships',
          },
          {
            element: <InternShipDetail />,
            path: 'internships/:id',
          },
          {
            element: <Volunteering />,
            path: 'volunteering',
          },
          {
            element: <VolunteeringDetail />,
            path: 'volunteering/:id',
          },
          {
            element: <ExchangePrograms />,
            path: 'exchangeprograms',
          },
          {
            element: <ExchangeProgramsDetail />,
            path: 'exchangeprograms/:id',
          },
          {
            element: <Scholarships />,
            path: 'scholarships',
          },
          {
            element: <ScholarShipsDetail />,
            path: 'scholarships/:id',
          },
        ],
      },

      {
        element: <Contact />,
        path: 'contact',
      },
      {
        element: <Fag />,
        path: 'faq',
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            path: 'user/:id',
            element: <UserLayout />,
            children: [
              {
                index: true,
                path: 'userView/',
                element: <ViewAnotherUser />,
              },
              {
                path: 'userRolesHistory/',
                element: <RoleHistoryAnother />,
              },
            ],
          },
        ],
      },
      {
        path: 'news',
        element: <NewsLayout />,
        children: [
          {
            index: true,
            path: 'news',
            element: <NewsMain />,
          },
          {
            path: 'detail/:id',
            element: <NewsDetail />,
          },
        ],
      },
      {
        element:<Secretariat/>,
        path:'secretariat'
      },
      {
        element:<SecretariatDetail/>,
        path:'secretariat/:id'
      },
      {
        element:<Board/>,
        path:'board'
      },
      {
        element:<BoardDetail/>,
        path:'board/:id'
      },
      {
        element:<Projects/>,
        path:'projects'
      },
      {
        element:<ProjectsDetail/>,
        path:'projects/:id'
      },
      {
        element: <LoginRouteCheck />,
        children: [
          {
            element: <Login />,
            path: 'login',
          },
        ],
      },
      {
        /* {
            
            element: < Login / > ,
            path: "login",
        }, */
      },
      {
        element: <AboutLayout />,
        path: 'about',
        children: [
          {
            index: true,
            path: 'about',
            element: <About />,
          },
        ],
      },
      {
        element: <TimelineLayout />,
        path: 'timeline',
        children: [
          {
            index: true,
            path: 'timeline',
            element: <Timeline />,
          },
        ],
      },
      {
        element: <ConceptLayout />,
        path: 'concept',
        children: [
          {
            index: true,
            path: 'concept',
            element: <Concept />,
          },
        ],
      },
      {
        element: <EmailVerify />,
        path: 'email/verify/:id',
      },
      {
        element: <RegisterRouteCheck />,
        children: [
          {
            element: <Register />,
            path: 'register',
          },
        ],
      },

      {
        element: <ForgotPassword />,
        path: 'forgotPassword',
      },
      {
        element: <ResetPassword />,
        path: 'resetPassword',
      },
    ],
  },
]

export default routes
export const browserRouter = createBrowserRouter(routes)
