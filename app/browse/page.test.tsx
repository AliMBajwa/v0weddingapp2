
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import BrowsePage from './page';
import { vendors } from '@/lib/data/vendors';

// Mock the global fetch function
global.fetch = jest.fn();

describe('BrowsePage', () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  it('displays a loading message and then renders vendors', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => vendors,
    });

    render(<BrowsePage />);

    // Check for loading state
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    // Wait for the vendors to be displayed
    await waitFor(() => {
      // Check that the loading message is gone
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();

      // Check that the vendor cards are rendered
      const vendorCards = screen.getAllByTestId('vendor-card');
      expect(vendorCards).toHaveLength(vendors.length);

      // Check for a specific vendor
      expect(screen.getByText('Elegant Exposures')).toBeInTheDocument();
    });
  });

  it('displays an error message if the fetch fails', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('Failed to fetch vendors'));

    render(<BrowsePage />);

    // Check for loading state
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    // Wait for the error message to be displayed
    await waitFor(() => {
      expect(screen.getByText('Error: Failed to fetch vendors')).toBeInTheDocument();
    });
  });
});
