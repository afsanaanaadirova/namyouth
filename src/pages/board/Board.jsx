import React from 'react'
import NewsHeader from '../../components/layout/public/components/NewsHeader'
import SecretariatBoardCard from '../../components/shared/card/SecretariatBoardCard'
import CardPresident from "../../components/shared/card/CardPresident"



export default function Board() {
  return (
    <div>
    <NewsHeader
      title={'Board'}
      text={
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor'
      }
      img={require('../../assets/images/secretariat-pic.png')}
    />
    <div className="mx-[50px] py-[50px]">
      <CardPresident img={require('../../assets/images/secretariat-pre-img.png')} name={"Name"} surname={"Surname"} about={"Lorem ipsum dolor sit amet, consetetur sadipscing elitr, seddiam nonumy eirmod tempor invidunt ut labore et dolore magnaaliquyam erat, sed diam voluptua. At vero takimata sanctus estLorem ipsum dolor sit amet. Lorem ipsum dolor sit amet,consetetur sadipscing elitr, sed diam nonumy eirmod temporinvidunt ut labore et Lorem ipsum dolor sit amet, consetetursadipscing elitr, sed diam nonumy eirmod tempor invidunt utlabore et dolore magna aliquyam erat, sed diam voluptua. At verotakimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsumdolor sit amet, consetetur sadipscing elitr, sed diam nonumyeirmod tempor invidunt ut labore et Lorem ipsum dolor sit amet,consetetur sadipscing elitr, sed diam nonumy eirmod temporinvidunt ut labore et dolore magna aliquyam erat, sed diamvoluptua. At vero takimata sanctus est Lorem ipsum dolor sitamet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr,sed diam nonumy eirmod tempor invidunt ut labore et"}/>
      <div className='mt-[100px] grid grid-cols-4 gap-4'>
        <SecretariatBoardCard />

      </div>
    </div>
  </div>
  )
}
