import { render, screen } from '@testing-library/react'
import { AuthBanner } from './AuthBanner'

describe('AuthBanner', () => {
  it('renders image with the given src and alt', () => {
    render(<AuthBanner src="/banner.png" alt="Code Connect" />)
    const img = screen.getByRole('img', { name: 'Code Connect' })
    expect(img).toHaveAttribute('src', '/banner.png')
  })
})
