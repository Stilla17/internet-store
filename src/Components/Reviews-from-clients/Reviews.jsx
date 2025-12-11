import React from 'react'
import avatar from './../../assets/Avatar.png';
import stars from './../../assets/Rating.png';


const Reviews = ({text}) => {
    return (
        <div className='bg-[#F6F7FA] w-[455px] rounded-xl p-5 mt-5 block'>

            <div className='flex items-center justify-start gap-5'>
                <img src={avatar} alt="" />
                <div>
                    <h2 className='font-bold'>Jerome Bell</h2>
                    <img src={stars} alt="" />
                </div>
            </div>
            <h1 className='text-[20px] font-bold mt-5'>Восхитительный мобильный</h1>
            
            <p className='text-[#474F5A]'>{text}</p>
            

        </div>
    )
}

export default Reviews