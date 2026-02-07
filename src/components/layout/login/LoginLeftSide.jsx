import React from 'react'


export default function LoginLeftSide() {
    return (

        <div style={{ backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.94902) 0%, rgba(32, 32, 33, 0.8) 0%),url(${require("../../../assets/images/Rectangle1539.png")})` }} className='hidden sm:block h-[100vh] w-[48%] bg-no-repeat bg-cover bg-center relative'>
            <div className='px-[25px] md:px-[50px] pt-[46px] h-[100%]'>
                <div>
                    <img src={require("../../../assets/images/Group1979.png")} alt="" className='w-[70%] md:w-[50%] lg:w-[40%] xl:w-[30%]' />
                </div>
                <div className='absolute top-[50%] w-[85%] md:w-[75%] xl:w-[75%] 2xl:w-[85%] translate-y-[-50%]'>
                    <p className='text-white text-[30px] md:text-[40px] leading-[40px] md:leading-[50px] xl:leading-[60px] '>
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.
                    </p>
                </div>
            </div>
        </div>
    )
}
