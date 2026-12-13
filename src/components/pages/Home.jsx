import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../layouts/Header'
import Benner from '../layouts/Benner'
import Vehicles from '../layouts/Vehicles'
import TheApp from '../layouts/TheApp'
import Locations from '../layouts/Locations'
import Principles from '../layouts/Principles'
import Blog from '../layouts/Blog'
import Map from '../layouts/Map'


const Home = () => {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const element = document.querySelector(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
   <>
   <Benner/>
   <Vehicles/>
   <TheApp/>
   <Locations/>
   <Principles/>
   <Blog/>
   <Map/>
   </>
  )
}

export default Home