import TextArea from "./TextArea"
import logo from '../assets/droply_logo.png'
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from 'motion/react'

const MobNav = () => {
    const [showMenu, setshowMenu] = useState(false)

    return (
        <div className='mobnav fixed w-full flex justify-center p-5 z-20 hidden'>
            <AnimatePresence>
                <motion.div layout transition={{type:'spring',stiffness:250,damping:20}} className="origin-top capsule bg-[rgba(255,255,255,0.2)] rounded-[40px] backdrop-blur-[80px] border border-solid border-[rgba(0,0,0,0.1)] px-5 py-3.75 w-[60%]">
                    <div className="flex justify-between items-center">
                        <div className="flex gap-3.75 items-center">
                            <img src={logo} className='w-[35px] h-[35px] object-contain' />
                            <TextArea weight={600} size={18} color='#0088ff'>Droply</TextArea>
                        </div>
                        <div onClick={() => setshowMenu(prev => !prev)} className="more hidden">
                            {showMenu ? <X size={24} color={'#000'} /> : <Menu size={20} color={'#000'} />}
                        </div>
                    </div>
                    {showMenu && <div className="nav-items flex flex-col items-start gap-2.5 mt-10">
                        <a href="#home">
                            <TextArea weight={700} size={26}>Home</TextArea>
                        </a>
                        <a href="#design">
                            <TextArea weight={700} size={26}>Design</TextArea>
                        </a>
                        <a href="#features">
                            <TextArea weight={700} size={26}>Features</TextArea>
                        </a>
                        <a href="#privacy">
                            <TextArea weight={700} size={26}>Privacy</TextArea>
                        </a>
                    </div>}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
export default MobNav