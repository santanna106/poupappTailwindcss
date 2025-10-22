import React from 'react'

interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
    children: React.ReactNode;
    className?:string;

}

export const List = ({ children, className, ...props } : ListProps) => {
    return (
        <ul className={`p-0 m-0 list-none mb-12 ${className || ''}`} {...props}>
            {children}
        </ul>
    )
} 