import React from 'react'
import Container from '../Container'
import Images from '../Images'
import Bike1 from '/src/assets/eBike1.png'
import Bike2 from '/src/assets/eBike2.png'

const Vehicles = () => {
  return (
    <section id="vehicles" className='py-20 scroll-mt-20'>
    <Container>
        <div className="text-center pb-18 ">
            <h5 className='text-[#00B200] text-xl '>Our Vehicles</h5>
            <h3 className='text-[40px] '>Discover the Gen4</h3>
        </div>
        <div className="lg:flex justify-center gap-x-5 ">
            <div><Images className={'pb-5'} imgSrc={Bike1}/></div>
            <div><Images className={'pb-5'} imgSrc={Bike2}/></div>
        </div>
    </Container>
    </section>
  )
}

export default Vehicles