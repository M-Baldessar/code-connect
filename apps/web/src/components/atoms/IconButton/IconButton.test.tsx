import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { IconButton } from './IconButton'

describe('IconButton', () => {
  it('renders with accessible label', () => {
    render(<IconButton label="Github" icon={<span>icon</span>} />)
    expect(screen.getByRole('button', { name: 'Github' })).toBeInTheDocument()
  })

  it('displays the label text below the icon', () => {
    render(<IconButton label="Github" icon={<span>icon</span>} />)
    expect(screen.getByText('Github')).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<IconButton label="Github" icon={<span>icon</span>} onClick={onClick} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
