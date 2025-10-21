import React from 'react'

const formatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
})

interface DailyBudgetProps {
    value: number;
}

function DailyBudget({ value }: DailyBudgetProps) {
    return (
        <p className={"m-0 text-primary-highlight font-bold text-[39px] leading-[125%] text-center"}>
            {formatter.format(value)}
        </p>
    )
}

export default DailyBudget