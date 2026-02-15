import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from './LoginPage';
import { BrowserRouter } from 'react-router-dom';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
    const actual = await vi.importActual('react-router-dom');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

// Mock Auth Store
const mockLogin = vi.fn();
vi.mock('@/store/authStore', () => ({
    useAuthStore: (selector) => selector({ login: mockLogin })
}));

describe('LoginPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders login form', () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );
        expect(screen.getByText('Welcome Back')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('intern@demo.com')).toBeInTheDocument();
    });

    it('validates required fields', async () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );
        
        fireEvent.click(screen.getByRole('button', { name: /Sign in/i }));
        
        await waitFor(() => {
            expect(screen.getByText('Invalid email address')).toBeInTheDocument();
            expect(screen.getByText('Password is required')).toBeInTheDocument();
        });
    });

    it('calls login on successful submission', async () => {
        render(
            <BrowserRouter>
                <LoginPage />
            </BrowserRouter>
        );

        fireEvent.change(screen.getByPlaceholderText('intern@demo.com'), { target: { value: 'intern@demo.com' } });
        fireEvent.change(screen.getByPlaceholderText('intern123'), { target: { value: 'intern123' } });
        
        fireEvent.click(screen.getByRole('button', { name: /Sign in/i }));

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith('intern@demo.com');
            expect(mockNavigate).toHaveBeenCalled();
        }, { timeout: 2000 }); // Increase timeout for simulated network delay
    });
});
