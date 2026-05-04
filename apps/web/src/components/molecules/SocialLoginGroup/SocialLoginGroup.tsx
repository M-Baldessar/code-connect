import { IconButton } from '../../atoms/IconButton'

export function SocialLoginGroup() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex w-full items-center gap-3">
        <span className="flex-1 h-px bg-border" />
        <span className="text-xs text-text-muted whitespace-nowrap">ou entre com outras contas</span>
        <span className="flex-1 h-px bg-border" />
      </div>
      <div className="flex gap-6">
        <IconButton
          label="Github"
          icon={<img src="/github.png" alt="" className="w-7 h-7 object-contain" />}
        />
        <IconButton
          label="Gmail"
          icon={<img src="/gmail.png" alt="" className="w-7 h-7 object-contain" />}
        />
      </div>
    </div>
  )
}
