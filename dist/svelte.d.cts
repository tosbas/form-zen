import { F as Fields, S as SubmitCallback, a as SubmitButtonOptions } from './types-mZxYvauh.cjs';

type FormZenActionOptions = {
    fields: Fields;
    onSubmit?: SubmitCallback;
    submitButton?: SubmitButtonOptions | string;
    formLabel?: string;
};
declare function formZen(node: HTMLElement, initialOptions: FormZenActionOptions): {
    update: (options: FormZenActionOptions) => void;
    destroy: () => void;
};

export { type FormZenActionOptions, formZen };
