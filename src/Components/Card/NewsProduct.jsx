
import React from 'react';

const Card = ({ img, title, price, discount, children }) => {
    return (
        <div className="w-[220px] p-4 rounded-xl shadow-md bg-white transition hover:shadow-lg">


            <div className="w-full pt-7 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                <img src={img} alt="" className="object-contain h-full" />
            </div>

            <p className="mt-2 text-sm text-gray-500">{title}</p>

            <div className="flex items-center gap-2 mt-1">
                <p className="text-lg font-semibold">{price} ₽</p>
                <span className="text-green-600 text-sm">{discount}</span>
            </div>

            {
                children
            }
        </div>
    );
};

export default Card;
