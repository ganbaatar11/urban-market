import React,{useEffect,useId,useRef} from 'react';
// Native <dialog> with showModal(), a title or ariaLabel required by the types,
// and focus restored to the trigger on close. Escape closes through the native cancel/close events.
type BaseModalProps={open:boolean;onClose:()=>void;children:React.ReactNode};
type ModalWithTitle=BaseModalProps&{title:string;ariaLabel?:never};
type ModalWithAriaLabel=BaseModalProps&{title?:never;ariaLabel:string};
export type ModalProps=ModalWithTitle|ModalWithAriaLabel;
export function Modal({open,onClose,title,ariaLabel,children}:ModalProps){const ref=useRef<HTMLDialogElement>(null);const returnFocusRef=useRef<Element|null>(null);const titleId=useId();
useEffect(()=>{const d=ref.current;if(!d)return;if(open&&!d.open){returnFocusRef.current=document.activeElement;d.showModal()}else if(!open&&d.open)d.close()},[open]);
useEffect(()=>{const d=ref.current;if(!d)return;const handleClose=()=>{onClose();if(returnFocusRef.current instanceof HTMLElement)returnFocusRef.current.focus()};d.addEventListener('close',handleClose);return()=>d.removeEventListener('close',handleClose)},[onClose]);
// aria-modal is set so screen readers treat content outside as inert.
return <dialog ref={ref} className="dialog" aria-modal="true" aria-labelledby={title?titleId:undefined} aria-label={!title?ariaLabel:undefined}>{title&&<h2 id={titleId}>{title}</h2>}{children}</dialog>}
