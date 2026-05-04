type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  withArrow?: boolean
}

export function Button({ children, withArrow = false, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`w-full bg-accent text-bg-base font-bold py-3 px-6 rounded-full cursor-pointer transition-colors hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
      {withArrow && ' →'}
    </button>
  )
}
