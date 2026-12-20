// Sample data: hand-written to exercise the codemod, not a real app.
import { FormField, FormFieldLabel } from "@salt-ds/core";
import {
  DatePicker,
  DatePickerOverlay,
  DatePickerSingleGridPanel,
  DatePickerSingleInput,
  DatePickerTrigger,
} from "@salt-ds/lab";
import type { SingleDateSelection } from "@salt-ds/lab";

export function DateFilter(props: { onChange: (date: SingleDateSelection | null) => void }) {
  return (
    <FormField>
      <FormFieldLabel>Report date</FormFieldLabel>
      <DatePicker selectionVariant="single" onSelectionChange={(_event, date) => props.onChange(date ?? null)}>
        <DatePickerTrigger>
          <DatePickerSingleInput />
        </DatePickerTrigger>
        <DatePickerOverlay>
          <DatePickerSingleGridPanel />
        </DatePickerOverlay>
      </DatePicker>
    </FormField>
  );
}
