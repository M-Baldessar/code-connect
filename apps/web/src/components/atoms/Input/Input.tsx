type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full bg-bg-input text-text-primary placeholder:text-text-muted rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-accent/50 transition-all ${className}`}
      {...props}
    />
  )
}
