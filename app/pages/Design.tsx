import React from 'react'
import Canvas from '~/components/Canvas'
import TextArea from '~/components/TextArea'
import logo from '../assets/droply_transparent_white.png'
import iconGrid from '../assets/icon-grid.png'
import iconShowcase from '../assets/icon-showcase.png'

const Design = () => {
  return (
    <div className='w-full bg-[#fff] p-20 pt-[200px]'>
        <div className="max-w-[120ch]">
            <TextArea size={35} weight={600} color="#1e1e1e"><span className="text-[#0088ff]">Droply</span> is designed for those who want to stay on top of their hydration but keep forgetting to drink water. With schedule-based reminders, customizable notification sounds, and automatic goal-completion shutoff,</TextArea>
        </div>
        <div className="cards mt-[200px] flex gap-5 items-end">
            <div className="card relative inline-block">
                <Canvas w={450} h={450} radius={30} img={'https://images.unsplash.com/photo-1503942142281-94af0aded523?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'}/>
                <div className="content absolute left-0 top-0 w-full h-full flex justify-center items-center gap-3">
                    <img src={logo} className="w-[100px] h-[100px] object-contain"/>
                    <TextArea size={34} weight={600} color="#fff">Droply</TextArea>
                </div>
            </div>
            <div className="card relative w-[450px] h-[450px] bg-[#0088ff] rounded-[30px] overflow-hidden flex justify-center items-center">
                <Canvas w={430} h={430} radius={20} img={iconGrid}/>
            </div>
            <div className="card relative flex-1 h-[900px] bg-[#0088ff] rounded-[30px] overflow-hidden flex justify-center items-center">
                <img src={iconShowcase} className="w-full h-full object-cover"/>
            </div>
        </div>
    </div>
  )
}

export default Design