import React from 'react'
import { render, screen } from '@testing-library/react'
import Home from '../pages/index'

jest.mock('next/head', () => {
    return function MockHead({ children }) {
        return <>{children}</>
    }
})

jest.mock('next/script', () => {
    return function MockScript() {
        return null
    }
})

describe('Home Page', () => {
    it('renders the navigation bar', () => {
        render(<Home />)
        expect(screen.getByText('CV Pro')).toBeInTheDocument()
    })

    it('renders the hero section', () => {
        render(<Home />)
        expect(screen.getByText(/أنشئ سيرة ذاتية احترافية/)).toBeInTheDocument()
    })

    it('renders feature cards', () => {
        render(<Home />)
        expect(screen.getByText('ATS Friendly')).toBeInTheDocument()
        expect(screen.getByText('Free PDF')).toBeInTheDocument()
    })

    it('renders the create CV button', () => {
        render(<Home />)
        expect(screen.getByText('Create CV')).toBeInTheDocument()
    })

    it('renders template options in builder', () => {
        render(<Home />)
        expect(screen.getByText('Modern Professional')).toBeInTheDocument()
        expect(screen.getByText('Minimalist Clean')).toBeInTheDocument()
    })

    it('renders the how-it-works steps', () => {
        render(<Home />)
        expect(screen.getByText(/اختر القالب/)).toBeInTheDocument()
        expect(screen.getByText(/أدخل بياناتك/)).toBeInTheDocument()
        expect(screen.getByText(/حمل الملف/)).toBeInTheDocument()
    })

    it('renders sign in button', () => {
        render(<Home />)
        expect(screen.getByText(/Sign In/)).toBeInTheDocument()
    })
})
