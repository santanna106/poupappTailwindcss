import React from 'react'

interface MainProps {
    children:React.ReactNode;
}

function Main({children} : MainProps) {
  return (
    <main className='w-full py-20 flex flex-col gap-10'>
        {children}
    </main>
  )
}


export default Main