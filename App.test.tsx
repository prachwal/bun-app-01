/** @jsxImportSource preact */
import { render, fireEvent } from '@testing-library/preact';
import { App } from './App';

describe('App component', () => {
  it('renders the welcome message', () => {
    const { getByText } = render(<App />);
    expect(getByText('Witaj w Preact z Bun!')).toBeInTheDocument();
  });

  it('renders the description', () => {
    const { getByText } = render(<App />);
    expect(getByText('To jest czysta aplikacja Preact bez starych komponentów.')).toBeInTheDocument();
  });

  it('increments counter on button click', () => {
    const { getByText } = render(<App />);
    const button = getByText('Zwiększ');
    const counter = getByText('Licznik: 0');

    fireEvent.click(button);
    expect(getByText('Licznik: 1')).toBeInTheDocument();
  });
});