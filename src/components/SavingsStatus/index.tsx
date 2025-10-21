import React from 'react'
import { IconSavings } from '../incos'
import ProgressBar from '../../ProgressBar'

function SavingsStatus() {
    return (
        <div className="flex flex-col gap-10">
            <p className="text-secondary-income flex items-center gap-2 justify-center text-xl leading-[125%]" >
                <IconSavings /> Economizar
            </p>
            <ProgressBar percent={42} />
        </div>
    )
}

export default SavingsStatus