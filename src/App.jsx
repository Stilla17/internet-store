import React from 'react'
import Card from './Components/Card/NewsProduct'
import ReviewCard from './Components/Review/Review';
import watch from './assets/watch.png';
import headphones from './assets/headphones2.png';
import ps4 from './assets/ps4.png';
import iphone from './assets/iphone.png';
import ipad from './assets/ipad.png';
import iphone2 from './assets/iphone2.png';
import mac from './assets/mac.png';
import jbl from './assets/jbl.png';
import beautiful from './assets/beatifulphone.png';
import blackheadphones from './assets/blackheadphones.png';
import mash from './assets/mash.png';
import work from './assets/work.png';

const App = () => {
  return (
    <div className='flex flex-wrap gap-5 w-[1200px] mx-auto mt-8'>
      <Card img={watch} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={headphones} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={ps4} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={iphone} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={ipad} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={iphone} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={iphone2} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={mac} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={jbl} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />
      <Card img={iphone} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} price={"114 099"} discount={"+13%"} />


   <div className="w-[1200px] mx-auto mt-14 ">
    <h2 className="text-2xl font-bold mb-5">Обзоры</h2>

    <div className="flex gap-6">
        <ReviewCard
            img={beautiful}   
            title="Обзор устаревших смартфонов"
            text="Lorem ipsum dolor sit amet consectetur. Rhoncus risus viverra enim nunc."
        />

        <ReviewCard
            img={work}
            title="Обзор устаревших смартфонов"
            text="Lorem ipsum dolor sit amet consectetur. Rhoncus risus viverra enim nunc."
        />

        <ReviewCard
            img={mash}
            title="Обзор устаревших смартфонов"
            text="Lorem ipsum dolor sit amet consectetur. Rhoncus risus viverра enim nunc."
        />
          <ReviewCard
            img={blackheadphones}
            title="Обзор устаревших смартфонов"
            text="Lorem ipsum dolor sit amet consectetur. Rhoncus risus viverра enim nunc."
        />
    </div>
</div>



    </div>
  )
}

export default App