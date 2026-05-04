import { render, screen } from '@testing-library/react'
import { AuthFooterCTA } from './AuthFooterCTA'

describe('AuthFooterCTA', () => {
  it('renders text and link', () => {
    render(
      <AuthFooterCTA
        text="Ainda não tem conta?"
        linkText="Crie seu cadastro!"
        href="/cadastro"
      />
    )
    expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toHaveAttribute('href', '/cadastro')
  })
})
