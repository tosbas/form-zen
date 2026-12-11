import { ReactNode } from 'react';
import { F as Fields, S as SubmitCallback, a as SubmitButtonOptions } from './types-mZxYvauh.cjs';

type FormZenReactProps = {
    fields: Fields;
    onSubmit?: SubmitCallback;
    submitButton?: SubmitButtonOptions | string;
    formLabel?: string;
    className?: string;
    children?: ReactNode;
};
declare function FormZenReact({ fields, onSubmit, submitButton, formLabel, className, children, }: FormZenReactProps): ReactNode;

export { FormZenReact, type FormZenReactProps, FormZenReact as default };
