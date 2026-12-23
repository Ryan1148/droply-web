import React, { useRef } from 'react'
import TextArea from '~/components/TextArea'
import Canvas from '~/components/Canvas'
import { FEATURES_DATA } from '~/data/features'
import {ChevronLeft, ChevronRight} from 'lucide-react'

const Features = () => {
  const carousalRef = useRef<HTMLDivElement>(null)

  const taptic = (tapType : string) =>{
    const carousal = carousalRef.current
    if(!carousal) return
    const card = carousal.querySelector<HTMLDivElement>('.card')
    if(!card) return
    const cardWidth = card.offsetWidth
    const gap = parseFloat(getComputedStyle(carousal).gap) || 0

    const taps = {
      right:cardWidth + gap,
      left:-(cardWidth + gap),
    }
    
    carousal.scrollBy({
      left: taps[tapType],
      behavior:'smooth'
    })
  }

  return (
    <div id="features" className='features-main w-full bg-[#fff] pt-[200px] pb-20'>
      <div className="feature-wrap px-20">
        <TextArea className='feature-txt' size={60} weight={700}>Features</TextArea>
      </div>
      <div ref={carousalRef} className="cards mt-10 flex gap-10 overflow-x-auto px-20">
        {FEATURES_DATA.map((item) => (
          <div key={item.id} className="card relative">
            <Canvas img={item.img} h={600} w={1100} radius={30} />
            <div className="content absolute left-0 top-0 w-full h-full flex items-center pl-10">
              <div className="max-w-[40ch]">
                <TextArea size={22} weight={600}>{item.desc}</TextArea>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center mt-5">
        <div className="btns rounded-full p-1 bg-[#f0f0f0] flex items-center gap-2.5">
          <button onClick={()=> taptic('left')} className="action-btn previous"><ChevronLeft size={26}/></button>
          <button onClick={()=> taptic('right')} className="action-btn next"><ChevronRight size={26}/></button>
        </div>
      </div>
    </div>
  )
}

export default Features