import React from 'react'

type FontWeight = 400 | 500 | 600 | 700 | 800

interface TextTypes {
  children?: string | React.ReactNode,
  color?: string,
  size?: number,
  weight?: FontWeight,
  className?:string
}

const TextArea = ({ children, color, weight, size, className }: TextTypes) => {
  return (
    <p className={`font-sans ${className}`} style={{ color: color ?? '#000', fontWeight: weight ?? 400, fontSize: size }}>{children}</p>
  )
}

export default TextArea