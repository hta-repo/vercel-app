import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders homepage sections and signs in a demo user', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      name: /launch a clean and friendly user portal in minutes/i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('heading', {
      name: /what people say about the experience/i,
    })
  ).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'sarah@example.com' },
  });

  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'sarah123' },
  });

  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(
    screen.getByRole('heading', { name: /welcome, sarah khan/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/product designer/i)).toBeInTheDocument();
});
