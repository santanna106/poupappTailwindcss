import type { Transaction } from "../../model/transaction"

const formater = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })



interface TransactionItemProps {
    item:Transaction;
}



export const TransactionItem = ( {item}:TransactionItemProps) => {
    const detailAddicionalClassName = item.value >= 0 ? "text-secondary-income" : "text-secondary-expense"

    return (
        <div className="flex justify-between">
            <div className={`flex flex-col gap-2 text-[15px] leading-[120%] font-medium ${detailAddicionalClassName}`}>
                <p className="m-0">{item.description}</p>
                <p className="m-0">{formater.format(item.value)}</p>
            </div>
            <div className="text-neutral-text text-sm leading-5">
                {new Date(item.date).toLocaleDateString('pt-BR')}
            </div>
        </div>
    )
} 