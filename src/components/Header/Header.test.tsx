import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './Header';

describe('Header', () => {
  it('renders brand title', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    expect(screen.getByText('Printify')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );
    const links = ['New Arrivals', 'Men', 'Women', 'Kids', 'Accessories'];
    links.forEach(text => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });
});