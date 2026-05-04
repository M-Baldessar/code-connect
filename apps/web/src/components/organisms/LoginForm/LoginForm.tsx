import { useState } from 'react'
import { Button } from '../../atoms/Button'
import { FormField } from '../../molecules/FormField'
import { RememberMeRow } from '../../molecules/RememberMeRow'
import { SocialLoginGroup } from '../../molecules/SocialLoginGroup'
import { AuthFooterCTA } from '../../molecules/AuthFooterCTA'

type LoginFormProps = {
  onSubmit?: (data: { email: string; password: string; remember: boolean }) => void
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (onSubmit) {
      onSubmit({ email, password, remember })
    } else {
      console.log({ email, password, remember })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-text-primary m-0">Login</h1>
        <p className="text-text-muted text-base">Boas-vindas! Faça seu login.</p>
      </div>

      <div className="flex flex-col gap-4">
        <FormField
          id="email"
          label="Email ou usuário"
          inputProps={{
            type: 'text',
            placeholder: 'usuario123',
            value: email,
            onChange: (e) => setEmail(e.target.value),
            required: true,
          }}
        />
        <FormField
          id="password"
          label="Senha"
          inputProps={{
            type: 'password',
            placeholder: '••••••',
            value: password,
            onChange: (e) => setPassword(e.target.value),
            required: true,
          }}
        />
      </div>

      <RememberMeRow checked={remember} onChange={setRemember} />

      <Button type="submit" withArrow>
        Login
      </Button>

      <SocialLoginGroup />

      <AuthFooterCTA
        text="Ainda não tem conta?"
        linkText="Crie seu cadastro!"
        href="/cadastro"
      />
    </form>
  )
}
