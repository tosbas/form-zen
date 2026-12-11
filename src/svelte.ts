import { FormZen } from "./index";
import type {
  Fields,
  SubmitButtonOptions,
  SubmitCallback,
} from "./types/types";

export type FormZenActionOptions = {
  fields: Fields;
  onSubmit?: SubmitCallback;
  submitButton?: SubmitButtonOptions | string;
  formLabel?: string;
};

export function formZen(
  node: HTMLElement,
  initialOptions: FormZenActionOptions,
): {
  update: (options: FormZenActionOptions) => void;
  destroy: () => void;
} {
  let options = initialOptions;
  let instance: FormZen | null = null;

  const mount = () => {
    instance?.destroy();
    instance = new FormZen(
      node,
      options.fields,
      options.onSubmit,
      options.submitButton,
      options.formLabel ? { label: options.formLabel } : {},
    );
  };

  mount();

  return {
    update(nextOptions) {
      options = nextOptions;
      mount();
    },
    destroy() {
      instance?.destroy();
      instance = null;
    },
  };
}
