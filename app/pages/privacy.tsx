import React from 'react'
import TextArea from '~/components/TextArea'
import lock from '../assets/lock.png'

const Privacy = () => {
  return (
    <div className='w-full h-[700px] bg-[#fff] p-20 flex justify-center items-center pt-0'>
      <div className="text-center flex flex-col items-center">
        <img src={lock} className="w-[90px] h-[90px] object-contain mb-5"/>
        <TextArea size={40} weight={700}>Your Data, Your Privacy</TextArea>
        <div className="max-w-[70ch]">
          <TextArea size={18} weight={600} color='#808080'>Droply doesn't store any of your personal data on its servers, all the data stays on your device and is automatically backed up to your Google Drive</TextArea>
        </div>
      </div>
    </div>
  )
}

export default Privacy