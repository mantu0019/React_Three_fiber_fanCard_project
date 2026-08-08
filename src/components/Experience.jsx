import { OrbitControls } from '@react-three/drei'
import { useControls } from 'leva'
import React from 'react'
import FanGroup from './FanGroup'

const Experience = () => {
 
  return (
      <>
      <ambientLight intensity={3} color={"#fffff"}/>
     <FanGroup/>
     <OrbitControls/>
     </>
  )
}

export default Experience


