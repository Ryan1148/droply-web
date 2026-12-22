import React from 'react'
import TextArea from '~/components/TextArea'
import Canvas from '~/components/Canvas'
import { FEATURES_DATA } from '~/data/features'

const Design = () => {
  return (
    <div className='w-full  bg-[#fff] p-[80px] pt-[200px]'>
      <TextArea size={60} weight={700}>Features</TextArea>
      <div className="cards mt-10 flex gap-10">
        {FEATURES_DATA.map((item) => (
          <div key={item.id} className="card relative">
            <Canvas img={item.img} h={600} w={1000} radius={30} />
            <div className="content absolute left-0 top-0 w-full h-full flex items-center pl-10">
              <div className="max-w-[40ch]">
                <TextArea size={22} weight={600}>{item.desc}</TextArea>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Design