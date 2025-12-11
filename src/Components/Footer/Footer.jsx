import React from 'react'
import logo from './../../assets/logo 1.png';
import icons from './../../assets/Frame 56.png';


const Footer = () => {



    return (
        <>
            <footer className='mt-20 p-8 bg-[#F2F5F9] w-full'>
                <div className='flex justify-between max-w-[1440px] mx-auto items-start'>

                    <div>
                        <img src={logo} alt="" />
                        <img src={icons} alt="" />
                    </div>

                    <div>
                        <p className='text-[#A1ABB9] text-[18px] mb-5 font-bold'>Пользователю</p>
                        <ol className='leading-8'>
                            <li className='text-[#263141] font-bold'><a href="">Связаться с нами</a></li>
                            <li className='text-[#263141] font-bold'><a href="">Поддерка пользователей</a></li>
                            <li className='text-[#263141] font-bold'><a href="">FAQ & Руководства</a></li>
                            <li className='text-[#263141] font-bold'><a href="">Политика конфиденциальности</a></li>
                            <li className='text-[#263141] font-bold'><a href="">Пользовательское соглашение</a></li>
                        </ol>
                    </div>

                    <div>
                        <p className='text-[#A1ABB9] text-[18px] mb-5 font-bold'>Популярные категории</p>
                        <ol className='leading-8'>
                            <li className='text-[#263141] font-bold'>Смартфоны</li>
                            <li className='text-[#263141] font-bold'>Teteras electricas</li>
                            <li className='text-[#263141] font-bold'>Стиральные машины</li>
                            <li className='text-[#263141] font-bold'>Телевизоры</li>
                            <li className='text-[#263141] font-bold'>Ноутбуки</li>
                        </ol>
                    </div>

                    <div>
                        <p className='text-[#A1ABB9] text-[18px] mb-5 font-bold'>Команда Behoof</p>
                        <ol className='leading-8'>
                            <li className='text-[#263141] font-bold'>О нас</li>
                            <li className='text-[#263141] font-bold'>Работа у нас</li>
                        </ol>
                    </div>

                </div>
            </footer>
        </>
    )
}

export default Footer