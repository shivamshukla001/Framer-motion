import React from 'react'
import { motion } from 'motion/react'
const DragCard = () => {
  return (
    <div>
        <motion.div
         drag 
         dragConstraints={{left:-80, right:80, top:-100, bottom:100}}
         dragElastic={0.2}
         >
            Drag me
        </motion.div>
    </div>
  )
}

export default DragCard