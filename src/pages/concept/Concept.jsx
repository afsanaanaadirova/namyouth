import React from 'react'
import ConceptItem from '../../components/shared/concept-item/ConceptItem'

const Concept = () => {
  return (
    <div>
     <div className='px-[56px] py-[108px] max-[912px]:px-[26px]'>
     <ConceptItem className=" pt-[102px] justify-between"/>
    </div>
    <section className='bg-[#F0F0F0] text-[#202021]'>
        <div className='px-[50px] py-[6.68rem]'>
          <div className='flex lg:justify-between max-[768px]:flex-col'>
            <div>
              <h1 className='font-bold md:text-[44px] text-[30px] md:pb-[0] pb-[20px]'>
                Our numbers
              </h1>
            </div>
            <div className='w-[25%] max-[768px]:w-[100%]'>
              <p className='text-[18px] leading-[26px]'>
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna
              </p>
            </div>
          </div>
          <div className='mt-[62px] flex max-[768px]:flex-col'>
            <div className='relative w-[30%]  max-[768px]:w-full max-[768px]:ml-[0] group overflow-hidden h-[300px] pb-[30px] border-b-[1px] border-gray-500 ml-[31px]'>
              <div className='absolute transition-[0.6s] bottom-[-35%] group-hover:bottom-[0%]'>
                <div className='flex'>
                  <h1 className='font-bold text-[72px] '>458</h1>
                  <span className='text-[49px] ml-[11px] font-bold'>+</span>
                </div>
                <div className=''>
                  <h1 className='font-bold text-[19px]'>Lorem ipsum dolor sit</h1>
                </div>
                <div className='pt-[20px] pb-[31px]  max-[768px]:pb-[116px]'>
                  <p className=''>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna </p>
                </div>
              </div>
            </div>
            <div className='relative w-[30%] max-[768px]:w-full  max-[768px]:ml-[0] group overflow-hidden h-[300px] pb-[30px] border-b-[1px] border-gray-500 ml-[31px]'>
              <div className='absolute transition-[0.6s] bottom-[-35%] group-hover:bottom-[0%]'>
                <div className='flex'>
                  <h1 className='font-bold text-[72px] '>458</h1>
                  <span className='text-[49px] ml-[11px] font-bold'>+</span>
                </div>
                <div className=''>
                  <h1 className='font-bold text-[19px]'>Lorem ipsum dolor sit</h1>
                </div>
                <div className='pt-[20px] pb-[31px] max-[768px]:pb-[116px]'>
                  <p className=''>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna </p>
                </div>
              </div>
            </div>
            <div className='relative w-[30%] max-[768px]:w-full  max-[768px]:ml-[0] group overflow-hidden h-[300px] pb-[30px] border-b-[1px] border-gray-500 ml-[31px]'>
              <div className='absolute transition-[0.6s] bottom-[-35%] group-hover:bottom-[0%]'>
                <div className='flex'>
                  <h1 className='font-bold text-[72px] '>458</h1>
                  <span className='text-[49px] ml-[11px] font-bold'>+</span>
                </div>
                <div className=''>
                  <h1 className='font-bold text-[19px]'>Lorem ipsum dolor sit</h1>
                </div>
                <div className='pt-[20px] pb-[31px] max-[768px]:pb-[116px]'>
                  <p className=''>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
 </div>
  )
}

export default Concept
