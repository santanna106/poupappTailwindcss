import React from 'react'

interface ContainerProps {
    children: React.ReactNode
}

function Container({ children }: ContainerProps) {
    return (
        <div className="max-w-[1200px] mx-auto flex gap-6">
            {children}
        </div>
    )
}

export default Container

