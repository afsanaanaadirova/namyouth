import React, { useEffect, useState } from 'react'
import MiniHeader from '../../components/layout/public/components/MiniHeader'
import Bio from '../../components/shared/bio/Bio'
import ProjectsCard from "../../components/shared/card/ProjectsCard"
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { getCountries } from '../../components/slices/auth'
import { useDispatch, useSelector } from 'react-redux'
import { useMemo } from 'react'
import { Oval } from 'react-loader-spinner'
import MainProjectsCard from '../../components/shared/card/MainProjectsCard'


export default function BoardDetail() {
  const [boardDetailPerson, setBoardDetailPerson] = useState({});
  const [countries, setCountries] = useState([]);
  const {id} = useParams()
  const projects = useSelector((state) => state.projects.projects)

  console.log(id);
const dispatch = useDispatch()
  useEffect(() => {
    axios.get(`${process.env.REACT_APP_DEV_API_URL}api/boardSecretariat/`+id).then(res => {
      setBoardDetailPerson(res.data.data.boardSecretariat);
    })
  }, [id]);

  useEffect(() => {
    dispatch(getCountries()).then((res) => {
      setCountries(res?.payload?.countries?.data?.countries)
    })
  }, [dispatch])
  console.log(boardDetailPerson);
  console.log(countries)

  const oneCountry = useMemo(
    () => countries.find(country => country.id === boardDetailPerson.country_id)
  ,[countries,boardDetailPerson.country_id])
  
  if (oneCountry) {
      console.log(oneCountry.name);
  }
  
 

 
  return (
    <div>
     
        {boardDetailPerson && oneCountry ?
        <>
        <MiniHeader bgImage={require('../../assets/images/miniheader.png')} name={boardDetailPerson.title} duty={boardDetailPerson.duty} personImg={`${process.env.REACT_APP_DEV_API_URL}/storage/${boardDetailPerson.image}`} specialty={"Expertise Nuclear Weapons Policy"} country={oneCountry.name} facebook={boardDetailPerson.facebook} instagram={boardDetailPerson.instagram}/>
        <Bio bioText={boardDetailPerson.description}/>
        <ProjectsCard image={require('../../assets/images/projectCard.png')} title={"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia."} text={"Lorem ipsum in the world high school or Harvard University."}/>
        </> : 
        <div className='w-[100%] h-[100vh] bg-black text-white text-[44px] flex justify-center items-center'>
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
         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-[238px]">
          {/* {projects.length > 0 &&
            randomIndices.map((index) => (
              <>
                <MainProjectsCard
                cardId={projects[index].id}
                  image={`${process.env.REACT_APP_DEV_API_URL}storage/${projects[index].cover}`}
                  text={projects[index].title}
                />
              </>
            ))} */}
        </div>
    </div>
  )
}
