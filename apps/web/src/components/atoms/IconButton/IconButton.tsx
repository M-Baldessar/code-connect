type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string
  icon: React.ReactNode
}

export function IconButton({ label, icon, className = '', ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex flex-col items-center gap-1.5 cursor-pointer bg-transparent border-none text-text-muted text-xs hover:text-text-primary transition-colors ${className}`}
      {...props}
    >
      <span className="flex items-center justify-center w-12 h-12 rounded-full bg-bg-input hover:bg-border transition-colors">
        {icon}
      </span>
      <span>{label}</span>
    </button>
  )
}
