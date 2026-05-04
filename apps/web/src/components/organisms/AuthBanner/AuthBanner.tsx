type AuthBannerProps = {
  src: string
  alt: string
}

export function AuthBanner({ src, alt }: AuthBannerProps) {
  return (
    <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-l-2xl">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
      />
    </div>
  )
}
