import React from 'react'

interface ProgressBarProps {
    percent:number;
}


function ProgressBar({percent}:ProgressBarProps) {
  return (
    <div className="bg-neutral-darker rounded-lg overflow-hidden w-full h-10">
        <div 
            style={{width: `${percent}` }}
            className="
                bg-primary-highlight
                h-full
                flex
                justify-center
                items-center
                text-neutral-darker
                text-base
                leading-[120%]
                transition-all
                duration-300
                ease-in-out

            "
        >
            {percent}%
        </div>
    </div>
  )
}

export default ProgressBar