type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement>

export function Checkbox({ className = '', ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={`w-4 h-4 rounded accent-accent cursor-pointer ${className}`}
      {...props}
    />
  )
}
