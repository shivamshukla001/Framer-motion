import React from 'react'
import { motion } from 'motion/react'
const AnimatedButton = ({
    children,
    stiffness=300,
    damping=15
}) => {
  return (
    <motion.button
     whileHover={{scale:1.55, y:-4}}
    whileTap={{scale:0.9, y:1}}
    transition={{type:"spring", stiffness, damping}}
    >

    {children}
    </motion.button>
  )
}

export default AnimatedButton