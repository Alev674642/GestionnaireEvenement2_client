import { useField, useFormikContext } from "formik";
import ReactDatePicker, { ReactDatePickerProps } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

type Props = Omit<ReactDatePickerProps, "onChange" | "selected"> & {
  name: string;
};

export default function FormikDatePicker(props: Props) {
  const { setFieldValue } = useFormikContext();
  const [field] = useField(props.name);
  return (
    <ReactDatePicker
      {...field}
      {...props}
      selected={(field.value && new Date(field.value)) || null}
      onChange={(val: Date | null) => {
        setFieldValue(field.name, val);
      }}
    />
  );
}
