type AuthLayoutProps = {
  banner: React.ReactNode
  children: React.ReactNode
}

export function AuthLayout({ banner, children }: AuthLayoutProps) {
  return (
    <div className="min-h-svh bg-bg-base flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-bg-card rounded-2xl overflow-hidden flex shadow-2xl">
        <div className="hidden md:flex w-[45%] flex-shrink-0">
          {banner}
        </div>
        <div className="flex-1 flex items-center justify-center p-8 md:p-10">
          {children}
        </div>
      </div>
    </div>
  )
}
