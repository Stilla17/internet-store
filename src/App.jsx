import React from 'react'
import Rece from './Components/recemenddens.jsx';
import Big_img from './assets/Frame 2357.jpg';
import Header from './Components/header.jsx';


const App = () => {
  return (
    <>
      <h2>Наша цель - создать фантастический <br/> сервис для всех потребителей</h2>
      <div style={{display:"flex",gap:"50px"}}>
        <Rece bigtext="5" title="Lorem ipsum dolor sit amet consectetur. Rhoncus risus nunc a pharetra viverra enim nunc. "/>
        <Rece bigtext="30" title="Lorem ipsum dolor sit amet consectetur. Rhoncus risus nunc a pharetra viverra enim nunc. "/>
        <Rece bigtext="300" title="Lorem ipsum dolor sit amet consectetur. Rhoncus risus nunc a pharetra viverra enim nunc. "/>
        <Rece bigtext="8" title="Lorem ipsum dolor sit amet consectetur. Rhoncus risus nunc a pharetra viverra enim nunc. "/>
      </div>

      <img src={Big_img} alt="" style={{margin:"auto",width:"1200px",marginTop:"70px"}}/>

      <hr />

      <Header/>

      <div style={{display:"flex",gap:"50px",}}>
        <img src="src/assets/Banner-Normal.jpg" alt="" style={{width:"60%"}}/>

        <img src="src/assets/Banner-Small.jpg" alt=""  style={{width:"30%"}}/>
      </div>
    </>
  )
}

export default App