import React from 'react'
import NewsHeader from '../../components/layout/public/components/NewsHeader'
import MainProjectsCard from '../../components/shared/card/MainProjectsCard'

export default function Projects() {
  return (
    <div>
        <NewsHeader
        img={require('../../assets/images/secretariat-pic.png')}
        title={'Projects'}
        text={
          'incididunt ut ero ero labore et dolore magna aliqua. Ut enim ad minim veniam, quis incididunt ut ero labore et dolore magna aliqua. Ut enim ad minim veniam, quis '
        }
      />
       <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-[85px] px-[50px]">
          <MainProjectsCard image={require('../../assets/images/projects-main.png')} text={"Lorem ipsum dolor sit amet, consectetu adipiscing elit consectetu adipiscing elit"}/>
          <MainProjectsCard image={require('../../assets/images/projects-main.png')} text={"Lorem ipsum dolor sit amet, consectetu adipiscing elit consectetu adipiscing elit"}/>
          <MainProjectsCard image={require('../../assets/images/projects-main.png')} text={"Lorem ipsum dolor sit amet, consectetu adipiscing elit consectetu adipiscing elit"}/>
          <MainProjectsCard image={require('../../assets/images/projects-main.png')} text={"Lorem ipsum dolor sit amet, consectetu adipiscing elit consectetu adipiscing elit"}/>

        </div>
    </div>
  )
}
