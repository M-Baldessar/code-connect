import { render, screen } from '@testing-library/react'
import { FormField } from './FormField'

describe('FormField', () => {
  it('renders label and input', () => {
    render(<FormField id="email" label="Email ou usuário" />)
    expect(screen.getByText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('associates label with input via htmlFor', () => {
    render(<FormField id="email" label="Email ou usuário" />)
    const label = screen.getByText('Email ou usuário').closest('label')
    expect(label).toHaveAttribute('for', 'email')
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'email')
  })
})
