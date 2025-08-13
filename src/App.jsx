import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import NepalWander from './components/NepalWander/NepalWander'
import GridSection from './components/GridSection/GridSection'
import TeamSection from './components/TeamSection/TeamSection'
import Footer from './components/Footer/Footer'
import TabSection from './components/TabSection/TabSection'
import TravellingHighlightsSection from './components/TravellingHighlightsSection/TravellingHighlightsSection'
import Heading from './components/Heading/Heading'

const App = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      
      <NepalWander heading="sajan sir"/>
      <GridSection/>
      <TabSection/>
      <TravellingHighlightsSection/>
      <TeamSection/>
      <Footer/>
    </>
  )
}

export default App
