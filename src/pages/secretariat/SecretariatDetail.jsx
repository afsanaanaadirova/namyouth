import React from 'react'
import MiniHeader from '../../components/layout/public/components/MiniHeader'
import Bio from '../../components/shared/bio/Bio'
import ProjectsCard from "../../components/shared/card/ProjectsCard"

export default function SecretariatDetail() {
  return (
    <div>
      <MiniHeader bgImage={require('../../assets/images/miniheader.png')} name={"Julia"} surname={"Jackson"} duty={"Vice President, Global Nuclear Policy Program"} personImg={require('../../assets/images/secretariat-pre-img.png')} specialty={"Expertise Nuclear Weapons Policy, US-Russia"}/>
        <Bio bioText={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur quo delectus temporibus vitae dolorem? Alias, vitae quis expedita dignissimos aperiam, cumque porro sint obcaecati quibusdam rerum saepe animi recusandae perferendis tempore ipsam quae omnis repellat. Nemo fuga recusandae aliquam voluptas quis quo vero ab non aut velit facere impedit quidem, ea consequuntur accusantium distinctio odio eum nulla eaque, exercitationem hic? Non porro odio eos explicabo necessitatibus doloremque perspiciatis sunt eum."}/>
        <ProjectsCard image={require('../../assets/images/projectCard.png')} title={"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia."} text={"Lorem ipsum in the world high school or Harvard University."}/>
    </div>
  )
}
