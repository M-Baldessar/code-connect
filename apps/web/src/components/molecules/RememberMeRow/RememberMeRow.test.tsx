import { render, screen } from '@testing-library/react'
import { RememberMeRow } from './RememberMeRow'

describe('RememberMeRow', () => {
  it('renders checkbox and forgot password link', () => {
    render(<RememberMeRow checked={false} onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
    expect(screen.getByText('Esqueci a senha')).toBeInTheDocument()
  })

  it('reflects checked state', () => {
    render(<RememberMeRow checked={true} onChange={() => {}} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })
})
