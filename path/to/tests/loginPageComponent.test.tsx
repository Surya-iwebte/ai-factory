import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import LoginPageComponent from '../loginPageComponent';

test('renders login page with username and password fields', () => {
  render(<LoginPageComponent />);
  expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
});

test('shows error message when username or password is empty', async () => {
  render(<LoginPageComponent />);
  fireEvent.click(screen.getByRole('button', { name: /submit/i }));
  expect(await screen.findByText('Username cannot be empty.')).toBeInTheDocument();
  expect(await screen.findByText('Password cannot be empty.')).toBeInTheDocument();
});