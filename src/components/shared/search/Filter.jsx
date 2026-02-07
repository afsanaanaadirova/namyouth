import React from 'react'
import SearchInput from './SearchInput'

export default function Search() {
    return (
        <div className='flex border border-[black] mb-[30px] mt-[28px] absolute w-[100%] max-[768px]:relative'>
            <div className='border-r border-black bg-[#3A82B2]'>
                <button className='px-[26px] py-[18px] text-[white] text-[18px] uppercase font-bold max-[768px]:lowercase max-[768px]:px-[12px] max-[768px]:text-[12px] max-[768px]:pt-[12px] max-[768px]:pb-[0]'>
                    Map
                </button>
            </div>
            <div className='border-r border-black bg-[#F0F0F0]'>
                <button className='px-[26px] py-[18px] text-[18px] text-[black] font-bold  max-[768px]:px-[12px] max-[768px]:text-[12px] max-[768px]:pt-[12px] max-[768px]:pb-[0]'>
                    List
                </button>
            </div>
            <SearchInput className="max-[768px]:py-[9px] px-[10px]" />
        </div>
    )
}
