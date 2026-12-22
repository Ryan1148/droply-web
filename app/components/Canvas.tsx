import React from 'react'

interface CanvasTypes {
    img: string,
    radius?:number,
    w?:number | string,
    h?:number | string,
}

const Canvas = ({ img,h,w,radius }: CanvasTypes) => {
    return (
        <div className="canvas overflow-hidden" style={{width:w ?? 100,height:h ?? 100,borderRadius:radius ?? 10}}>
            <img src={img} className='w-full h-full object-cover' />
        </div>
    )
}

export default Canvas