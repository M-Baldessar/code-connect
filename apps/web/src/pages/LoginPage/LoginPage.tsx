import { AuthLayout } from '../../components/templates/AuthLayout'
import { AuthBanner } from '../../components/organisms/AuthBanner'
import { LoginForm } from '../../components/organisms/LoginForm'

export function LoginPage() {
  return (
    <AuthLayout banner={<AuthBanner src="/banner.png" alt="Code Connect" />}>
      <LoginForm />
    </AuthLayout>
  )
}
