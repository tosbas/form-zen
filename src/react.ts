import { createElement, useEffect, useRef, type ReactNode } from "react";
import { FormZen } from "./index";
import type {
  Fields,
  SubmitButtonOptions,
  SubmitCallback,
} from "./types/types";

export type FormZenReactProps = {
  fields: Fields;
  onSubmit?: SubmitCallback;
  submitButton?: SubmitButtonOptions | string;
  formLabel?: string;
  className?: string;
  children?: ReactNode;
};

export function FormZenReact({
  fields,
  onSubmit,
  submitButton,
  formLabel,
  className,
  children,
}: FormZenReactProps): ReactNode {
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onSubmit);
  callbackRef.current = onSubmit;

  useEffect(() => {
    if (!containerRef.current) return;
    const form = new FormZen(
      containerRef.current,
      fields,
      (data) => callbackRef.current?.(data),
      submitButton,
      formLabel ? { label: formLabel } : {},
    );
    return () => form.destroy();
  }, [fields, submitButton, formLabel]);

  return createElement(
    "div",
    {
      ref: containerRef,
      className,
    },
    children,
  );
}

export default FormZenReact;
