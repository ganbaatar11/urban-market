import React from 'react';
// Either visible text (and no ariaLabel), or an icon with a required ariaLabel.
// Raw aria-label is omitted from the props, and the component's own aria-label is applied after the spread:
// TypeScript does not check hyphenated JSX attributes, so a stray aria-label must not be able to override it.
type BaseButtonProps=Omit<React.ButtonHTMLAttributes<HTMLButtonElement>,'aria-label'|'children'>;
type ButtonWithText=BaseButtonProps&{children:React.ReactNode;ariaLabel?:never;icon?:never};
type IconOnlyButton=BaseButtonProps&{icon:React.ReactNode;children?:never;ariaLabel:string};
export type ButtonProps=ButtonWithText|IconOnlyButton;
export function Button({children,icon,ariaLabel,type='button',...rest}:ButtonProps){return <button type={type} {...rest} aria-label={ariaLabel}>{icon!=null?<span aria-hidden="true">{icon}</span>:children}</button>}
