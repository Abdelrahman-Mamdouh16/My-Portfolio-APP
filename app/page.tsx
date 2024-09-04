import React from 'react'
import About from './(component)/About/About'
import Home from './(component)/Home/Home'
import Education from './(component)/Experience/Experience'
import TechnicalSkills from './(component)/TechnicalSkills/TechnicalSkills'

export default function page() {
  return (
    <>
      <Home/>
      <About/>
      <Education/>
      <TechnicalSkills/>
    </>
  )
}
