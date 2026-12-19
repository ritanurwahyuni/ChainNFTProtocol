// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTProtocol title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTProtocol/i);
    expect(titleElement).toBeInTheDocument();
});
