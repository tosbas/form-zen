import { F as Fields, S as SubmitCallback, a as SubmitButtonOptions, b as FormOptions } from './types-mZxYvauh.cjs';
export { c as Field, d as FormElement, I as InputType } from './types-mZxYvauh.cjs';

declare class FormZen {
    private static nextInstanceId;
    private static readonly hostFormOwners;
    private root;
    private form;
    private fields;
    private callback;
    private readonly instanceId;
    private readonly ownsForm;
    private readonly submitHandler;
    constructor(target: string | HTMLElement, fields?: Fields, submitCallback?: SubmitCallback, submitButton?: SubmitButtonOptions | string, formOptions?: FormOptions);
    addFields(fields: Fields): void;
    removeFields(names: string[]): void;
    addButtonSubmit(label?: string, ariaLabel?: string): void;
    addCallback(cb: SubmitCallback): void;
    destroy(): void;
    private assertField;
    private validateFields;
    private cloneField;
    private getSubmitLabel;
    private getSubmitAriaLabel;
    private getFormLabel;
    private createForm;
    private renderFields;
    private bindSubmit;
    private updateRequiredCheckboxValidity;
    emitSubmit(): void;
    private getSubmitButton;
    private getFormData;
    private mount;
}

export { Fields, FormZen, SubmitButtonOptions, SubmitCallback };
