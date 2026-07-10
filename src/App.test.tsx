import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre Inventis', () => {
  render(<App />);
  const titleElement = screen.getAllByText(/Inventis/i);
  expect(titleElement.length).toBeGreaterThan(0);
});
