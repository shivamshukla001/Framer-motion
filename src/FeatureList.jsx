import React from 'react'
import { motion } from 'motion/react'
import { animate, delay } from 'motion'
const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 1, delayChildren: 4 } }
}

const item = {
    hidden: { opacity: 0, y: 20},
    visible: { opacity: 1, y:0 }
}
const FeatureList = () => {
    const featureList = ["Fast", "Talent", "Destractive", "Handsome"]
    return (

        // <motion.ul initial={{y:-20}} animate={{y:0}} transition={{duration:1}} >
        //     {featureList.map(feature => <motion.li key={Math.random()} transition={{duration:1}} initial={{opacity:0}} animate={{opacity:1}}  >{feature}</motion.li>)}
        // </motion.ul>

        <motion.ul variants={container} initial="hidden"  animate="visible" >
            {featureList.map(feature => 
            <motion.li key={Math.random()} variants={item}>{feature}</motion.li>)}
        </motion.ul>
    )
}

export default FeatureList