import { render, screen } from '@testing-library/react';
import { Hero } from './Hero';

describe('Hero', () => {
  it('renders hero title', () => {
    render(<Hero />);
    expect(screen.getByText('Print Your Story on Every Thread')).toBeInTheDocument();
  });

  it('renders buttons', () => {
    render(<Hero />);
    expect(screen.getByText('Customize Yours')).toBeInTheDocument();
    expect(screen.getByText('Shop Collection')).toBeInTheDocument();
  });
});
