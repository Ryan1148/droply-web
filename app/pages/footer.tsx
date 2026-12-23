import React from 'react'
import bg from '../assets/gradient-bg.png'
import TextArea from '~/components/TextArea'
import logo from '~/assets/droply_transparent_white.png'

const Footer = () => {
    return (
        <div className='footer w-full h-screen relative'>
            <img src={bg} className="foot-bg w-full h-full object-cover" />
            <div className="content p-20 w-full h-[550px] absolute bottom-0 left-0 flex flex-col justify-between">
                <div className="footitems flex justify-between items-end">
                    <div className="">
                        <div className="flex items-center gap-3 mb-3">
                            <img src={logo} className="w-[60px] h-[60px] object-contain" />
                            <TextArea className='foot-title' size={24} weight={600} color="#fff">Droply</TextArea>
                        </div>
                        <TextArea className='foot-desc' size={20} weight={500} color="#fff">A healthier you starts with better hydration.</TextArea>
                    </div>
                    <div className="footlinks flex items-center gap-5">
                        <a href="https://ryan1148.github.io/droply-legal/terms-of-use/">
                            <TextArea className='footlink' size={16} weight={500} color="#fff">Terms of Use</TextArea>
                        </a>
                        <a href="https://ryan1148.github.io/droply-legal/privacy-policy">
                            <TextArea className='footlink' size={16} weight={500} color="#fff">Privacy Policy</TextArea>
                        </a>
                        <a href="https://ryan1148.github.io/droply-legal/faq">
                            <TextArea className='footlink' size={16} weight={500} color="#fff">FAQ</TextArea>
                        </a>
                    </div>
                </div>
                <div className="footend flex items-center justify-between">
                    <TextArea size={14} weight={600} color="#fff">A Product by GigaX</TextArea>
                    <TextArea size={14} weight={600} color="#fff">© 2026 Droply. All rights reserved</TextArea>
                </div>
            </div>
        </div>
    )
}

export default Footer