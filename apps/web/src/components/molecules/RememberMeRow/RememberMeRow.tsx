import { Checkbox } from '../../atoms/Checkbox'

type RememberMeRowProps = {
  checked: boolean
  onChange: (checked: boolean) => void
}

export function RememberMeRow({ checked, onChange }: RememberMeRowProps) {
  return (
    <div className="flex items-center justify-between">
      <label className="flex items-center gap-2 text-sm text-text-muted cursor-pointer select-none">
        <Checkbox
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        Lembrar-me
      </label>
      <a
        href="#"
        className="text-sm text-text-muted underline hover:text-text-primary transition-colors"
      >
        Esqueci a senha
      </a>
    </div>
  )
}
