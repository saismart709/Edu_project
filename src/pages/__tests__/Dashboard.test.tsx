import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Dashboard from '../Dashboard';
import { UserProvider } from '../../context/UserContext';

describe('Dashboard', () => {
  it('renders the welcome message', () => {
    render(
      <BrowserRouter>
        <UserProvider>
          <Dashboard />
        </UserProvider>
      </BrowserRouter>
    );
    expect(screen.getByText('home.welcome')).toBeInTheDocument();
    expect(screen.getByText('home.tagline')).toBeInTheDocument();
  });

  it('renders quick action buttons', () => {
    render(
      <BrowserRouter>
        <UserProvider>
          <Dashboard />
        </UserProvider>
      </BrowserRouter>
    );
    expect(screen.getByText('home.takeAssessment')).toBeInTheDocument();
    expect(screen.getByText('home.exploreCareers')).toBeInTheDocument();
  });
});
