import React from 'react'
import TextArea from './TextArea'
import logo from '../assets/droply_logo.png'
import {Menu} from 'lucide-react'

const Navbar = () => {
    return (
        <div className='navbar fixed w-full flex justify-center p-5 z-20'>
            <div className="capsule flex justify-between items-center bg-[rgba(255,255,255,0.2)] rounded-[40px] backdrop-blur-[80px] border border-solid border-[rgba(0,0,0,0.05)] px-5 py-3.75 w-[60%]">
                <div className="flex gap-3.75 items-center">
                    <img src={logo} className='w-[35px] h-[35px] object-contain' />
                    <TextArea weight={600} size={18} color='#0088ff'>Droply</TextArea>
                </div>
                <div className="nav-items flex items-center gap-10">
                    <a href="#home">
                        <TextArea weight={500} size={16}>Home</TextArea>
                    </a>
                    <a href="#design">
                        <TextArea weight={500} size={16}>Design</TextArea>
                    </a>
                    <a href="#features">
                        <TextArea weight={500} size={16}>Features</TextArea>
                    </a>
                    <a href="#privacy">
                        <TextArea weight={500} size={16}>Privacy</TextArea>
                    </a>
                </div>
                <div className="more hidden">
                    <Menu size={20} color={'#000'}/>
                </div>
            </div>
        </div>
    )
}

export default Navbar