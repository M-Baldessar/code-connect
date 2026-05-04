type AuthFooterCTAProps = {
  text: string
  linkText: string
  href: string
}

export function AuthFooterCTA({ text, linkText, href }: AuthFooterCTAProps) {
  return (
    <p className="text-center text-sm text-text-muted">
      {text}{' '}
      <a
        href={href}
        className="text-accent font-semibold hover:underline transition-colors"
      >
        {linkText} 🗒️
      </a>
    </p>
  )
}
