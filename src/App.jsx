import React from 'react'
import {motion, scale} from 'motion/react'
import AnimatedButton from './AnimatedButton'
import FeatureList from './FeatureList'
import DragCard from './DragCard'
import RotatingDiv from './RotatingDiv'
import MainPage from './MainPage'
const App = () => {
  return (
    <>
      {/* <motion.div initial={{opacity:0,y:-100}} animate={{opacity:1,y:0}} transition={{duration:2, ease:"easeInOut" }} >
        <h1>Hello world</h1>
      </motion.div> */}

      {/* <motion.button
       whileHover={{scale:1.05, y:-2}}
       whileTap={{scale:0.9, y:1}}
       transition={{type:"spring", stiffness:300, damping:4}}
       >
        <span>Hover</span>
      </motion.button> */}

      {/* <AnimatedButton>Hover</AnimatedButton> */}
      {/* <FeatureList/> */}
      {/* <DragCard/> */}
      {/* <RotatingDiv/> */}
      <MainPage/>
    </>

  )
}

export default App