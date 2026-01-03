import React from 'react'
import { motion } from 'motion/react'
const RotatingDiv = () => {
  return (
    <motion.div initial={{rotate:0, x:0}} transition={{duration:2}} animate={{rotate:180, y:100}}>
        <div style={{width:'60px', height:'60px', backgroundColor:'red'}}>
        
        </div>
    </motion.div>
  )
}

export default RotatingDiv