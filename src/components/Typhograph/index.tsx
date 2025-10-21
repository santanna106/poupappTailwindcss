import React from 'react'

const TAGS = {
    h1: 'h1',
    h2: 'h2',
    body: 'p',
} as const;

type Variant = keyof typeof TAGS;

const VARIANT_CLASS ={
    body:'m-0 text-neutral-text text-base leading-[120%]',
    h1:'m-0 text-neutral-text text-[31px] leading-[120%]' ,
    h2:'m-0 text-neutral-text '
}



interface TypographyProps {
    children: React.ReactNode;
    variant: Variant;
}

function Typography({ children, variant = "body" }: TypographyProps) {

    const Component = TAGS[variant];
    const className = VARIANT_CLASS[variant] || VARIANT_CLASS.body

    return (
        <Component className={className}>
            {children}
        </Component>
    )
}

export default Typography

