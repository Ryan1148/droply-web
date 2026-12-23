import React from 'react'
import Canvas from '~/components/Canvas'
import TextArea from '~/components/TextArea'
import logo from '../assets/droply_transparent_white.png'
import iconGrid from '../assets/icon-grid.png'
import iconShowcase from '../assets/icon-showcase.png'

const Design = () => {
  return (
    <div id='design' className='design-main w-full bg-[#fff] p-20 pt-[200px]'>
        <div className="design-wrap max-w-[120ch]">
            <TextArea className='design-txt' size={35} weight={600} color="#1e1e1e"><span className="text-[#0088ff]">Droply</span> is designed for those who want to stay on top of their hydration but keep forgetting to drink water. With schedule-based reminders, customizable notification sounds, and automatic goal-completion shutoff,</TextArea>
        </div>
        <div className="cards mt-[200px] flex gap-5 items-end">
            <div className="card relative flex-1 h-[1000px] bg-[#0088ff] rounded-[30px] overflow-hidden flex justify-center items-center">
                <img src={iconShowcase} className="w-full h-full object-cover"/>
            </div>
        </div>
    </div>
  )
}

export default Design