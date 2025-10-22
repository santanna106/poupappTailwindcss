interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
    children: React.ReactNode;
    className? : string;
}


export const ListItem = ({ children, className, ...props }: ListItemProps) => {
    return (
        <li
            className={`border-b border-neutral-header pb-4 mb-4 last:border-none last:pb-0 last:mb-0 ${className || ''}`}
            {...props}
        >
            {children}
        </li>
    )
} 