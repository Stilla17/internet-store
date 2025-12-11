import React from 'react';

const ReviewCard = ({ img, title, text }) => {
    return (
        <div className="w-[330px] rounded-xl overflow-hidden shadow-md bg-white hover:shadow-lg transition cursor-pointer">
        
            <div className="w-full h-[180px] bg-gray-200 flex items-center justify-center overflow-hidden">
                <img src={img} alt="" className="object-cover w-full h-full" />
            </div>

            <div className="p-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-gray-500 mt-1">{text}</p>

                <button className="text-blue-600 mt-3 font-bold">
                    Смотреть →
                    
                </button>
            </div>
        </div>
    );
};

export default ReviewCard;
