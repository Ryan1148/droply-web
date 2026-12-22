import React from 'react'
import TextArea from './TextArea'
import logo from '../assets/droply_logo.png'

const Navbar = () => {
    return (
        <div className='fixed w-full flex justify-center p-5 z-20'>
            <div className="flex justify-between items-center bg-[rgba(255,255,255,0.2)] rounded-[40px] backdrop-blur-[80px] border border-solid border-[rgba(0,0,0,0.05)] px-5 py-3.75 w-[60%]">
                <div className="flex gap-3.75 items-center">
                    <img src={logo} className='w-[35px] h-[35px] object-contain' />
                    <TextArea weight={600} size={18} color='#0088ff'>Droply</TextArea>
                </div>
                <div className="flex items-center gap-10">
                    <TextArea weight={500} size={16}>Home</TextArea>
                    <TextArea weight={500} size={16}>Features</TextArea>
                    <TextArea weight={500} size={16}>Design</TextArea>
                    <TextArea weight={500} size={16}>About Us</TextArea>
                </div>
            </div>
        </div>
    )
}

export default Navbar