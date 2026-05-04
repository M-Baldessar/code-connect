type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>

export function Label({ children, className = '', ...props }: LabelProps) {
  return (
    <label className={`text-sm font-medium text-text-label ${className}`} {...props}>
      {children}
    </label>
  )
}
