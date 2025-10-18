import { render, screen } from '@testing-library/react';
import App from './App';

test('renders site title in Navbar', () => {
  render(<App />);
  // Look for the Navbar title
  const titleElement = screen.getByText(/Dan’s Pokehub/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders Featured Cards section', () => {
  render(<App />);
 
  const featuredCards = screen.getByText(/FEATURED CARDS/i);
  expect(featuredCards).toBeInTheDocument();
});