import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import BarcodeLabel from '@/components/BarcodeLabel'

const MOCK_PROPS = {
  name: 'Bookshelf A',
  locationPath: ['Living Room', 'Bookshelf A'],
  code: 'BSA001',
}

describe('BarcodeLabel — rendering', () => {
  it('renders the location name', () => {
    render(<BarcodeLabel {...MOCK_PROPS} />)
    expect(screen.getByText('Bookshelf A')).toBeInTheDocument()
  })

  it('renders the location path joined with ›', () => {
    render(<BarcodeLabel {...MOCK_PROPS} />)
    expect(screen.getByText('Living Room › Bookshelf A')).toBeInTheDocument()
  })

  it('does not render path when locationPath is empty', () => {
    render(<BarcodeLabel {...MOCK_PROPS} locationPath={[]} />)
    expect(screen.queryByText(/›/)).not.toBeInTheDocument()
  })

  it('renders a single-segment path without separator', () => {
    render(<BarcodeLabel {...MOCK_PROPS} locationPath={['Root']} />)
    expect(screen.getByText('Root')).toBeInTheDocument()
    expect(screen.queryByText(/›/)).not.toBeInTheDocument()
  })

  it('renders an SVG element for the QR code', () => {
    const { container } = render(<BarcodeLabel {...MOCK_PROPS} />)
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders a different QR code when code prop changes', () => {
    const { rerender, container } = render(<BarcodeLabel {...MOCK_PROPS} code="AAA" />)
    const svgBefore = container.querySelector('svg')!.outerHTML

    rerender(<BarcodeLabel {...MOCK_PROPS} code="BBB" />)
    const svgAfter = container.querySelector('svg')!.outerHTML

    expect(svgBefore).not.toBe(svgAfter)
  })
})
