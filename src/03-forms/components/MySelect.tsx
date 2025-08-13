import { useField, ErrorMessage } from "formik";

interface Props {
  label: string;
  name: string;
  placeholder?: string;
  [x: string]: any;
}

export const MySelect = ({ label, ...props }: Props) => {
  const [field, meta] = useField(props);

  return (
    <>
      <label htmlFor={props.id || props.name}>{label}</label>
      <select
        className={`select-input ${meta.touched && meta.error ? "error" : ""}`}
        {...field}
        {...props}
      />
      <ErrorMessage name={props.name} component="span" className="error" />
    </>
  );
};
