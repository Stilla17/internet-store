import React from 'react'
import Card from './Components/Card/Card'
import watch from './assets/2272131 1.png';
const App = () => {
  return (
    <div className='flex'>
      <Card className={"bg-red-400 text-white"} img={watch} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} />
      <Card img={watch} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} />
      <Card img={watch} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} />
      <Card img={watch} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} />
      <Card img={watch} title={"Apple iPhone 13 Pro Max 256 ГБ серый"} >
        <button className='bg-green-300 p-2 rounded-md'>More Info</button>
      </Card>

    </div>
  )
}

export default App