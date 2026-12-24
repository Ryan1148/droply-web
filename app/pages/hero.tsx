import React from 'react'
import bg from '../assets/droply-bg.png'
import Navbar from '~/components/Navbar'
import TextArea from '~/components/TextArea'
import { BsGooglePlay } from "react-icons/bs";
import MobNav from '~/components/MobNav';

const Hero = () => {
    return (
        <div id='home' className='bg-white hero-main relative w-full h-screen bg-black border-b border-solid border-[#e1e1e1] overflow-hidden'>
            <Navbar/>
            <MobNav/>
            <img src={bg} className='absolute left-0 top-0 w-full h-full object-cover hero-bg' />
            <div className="content relative w-full h-screen p-20 pt-[170px] z-10">
                <div className="txt-wrap max-w-[48ch]">
                    <TextArea className='hero-txt' size={40} weight={600}>A healthier you <span className='text-[#0088ff]'>starts with better hydration.</span> Your daily wellness starts here.</TextArea>
                    <button className="CTA flex bg-black items-center gap-3 border border-solid border-[#e1e1e1] rounded-full px-3.75 py-2.5 mt-5">
                        <BsGooglePlay size={20} color='#fff'/>
                        <TextArea size={15} weight={500} color='#fff'>Get it on Google Play</TextArea>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Hero