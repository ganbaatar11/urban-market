import React,{useId} from 'react';
// Require a label (or ariaLabel) through the types, and let the component
// own the id, label association, aria-invalid and aria-describedby so consumers cannot omit them.
// Owned attributes are applied after the spread so hyphenated ARIA props (not type-checked in JSX) cannot override them.
type WithLabel={label:string;ariaLabel?:never};
type WithAriaLabel={label?:never;ariaLabel:string};
type FieldBase={id?:string;error?:string};
type Owned='id'|'aria-label'|'aria-labelledby'|'aria-invalid'|'aria-describedby';
export type TextFieldProps=Omit<React.InputHTMLAttributes<HTMLInputElement>,Owned>&FieldBase&(WithLabel|WithAriaLabel);
export type SelectFieldProps=Omit<React.SelectHTMLAttributes<HTMLSelectElement>,Owned>&FieldBase&(WithLabel|WithAriaLabel);
function useFieldIds(id?:string,error?:string){const auto=useId();const fieldId=id??auto;const errorId=`${fieldId}-error`;return {fieldId,errorId,described:error?errorId:undefined}}
const FieldError=({id,error}:{id:string;error?:string})=>error?<p id={id} className="error" role="alert">{error}</p>:null;
export function TextField({id,label,ariaLabel,error,...rest}:TextFieldProps){const {fieldId,errorId,described}=useFieldIds(id,error);return <>{label&&<label htmlFor={fieldId}>{label}</label>}<input {...rest} id={fieldId} aria-label={!label?ariaLabel:undefined} aria-invalid={!!error} aria-describedby={described}/><FieldError id={errorId} error={error}/></>}
export function SelectField({id,label,ariaLabel,error,children,...rest}:SelectFieldProps){const {fieldId,errorId,described}=useFieldIds(id,error);return <>{label&&<label htmlFor={fieldId}>{label}</label>}<select {...rest} id={fieldId} aria-label={!label?ariaLabel:undefined} aria-invalid={!!error} aria-describedby={described}>{children}</select><FieldError id={errorId} error={error}/></>}
