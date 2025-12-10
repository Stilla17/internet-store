import React from 'react'

const Card = ({ img, title, className, children }) => {
    return (
        <div className={`p-2 ${className}`}>
            <img src={img} alt="" />
            <p>{title}</p>

            {
                children
            }
        </div>
    )
}

export default Card