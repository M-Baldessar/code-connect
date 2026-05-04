import { Input } from '../../atoms/Input'
import { Label } from '../../atoms/Label'

type FormFieldProps = {
  id: string
  label: string
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>
}

export function FormField({ id, label, inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...inputProps} />
    </div>
  )
}
