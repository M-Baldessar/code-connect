import { render, screen } from '@testing-library/react'
import { SocialLoginGroup } from './SocialLoginGroup'

describe('SocialLoginGroup', () => {
  it('renders Github and Gmail buttons', () => {
    render(<SocialLoginGroup />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Gmail' })).toBeInTheDocument()
  })

  it('renders divider text', () => {
    render(<SocialLoginGroup />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
  })
})
