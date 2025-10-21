import React from 'react'


interface CardProps {
    children:React.ReactNode;
}

function Card({children}:CardProps) {
  return (
    <div className={"bg-neutral-surface rounded-3xl flex flex-col"}>
        {children}
    </div>
  )
}

export function CardHeader({children}:CardProps) {
  return (
    <div className={"bg-neutral-header p-4 text-center rounded-t-3xl text-neutral-text text-xl leading-[120%] font-bold"}>
        {children}
    </div>
  )
}

export function CardBody({children}:CardProps) {
  return (
    <div className={"py-6 px-4 flex-grow flex flex-col jstify-center"}>
        {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Body = CardBody

export default Card