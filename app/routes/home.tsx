import React from 'react'
import Hero from './Hero'
import Features from '~/pages/Features'
import Design from '~/pages/Design'
import Privacy from '~/pages/privacy'
import Footer from '~/pages/footer'

const Home = () => {
  return (
    <>
      <Hero />
      <Design />
      <Features />
      <Privacy/>
      <Footer/>
    </>
  )
}

export default Home