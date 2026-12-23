import React from 'react'
import Hero from '../pages/hero'
import Features from '~/pages/features'
import Design from '~/pages/design'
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