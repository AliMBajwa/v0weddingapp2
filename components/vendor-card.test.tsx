
import React from 'react';
import { render, screen } from '@testing-library/react';
import { VendorCard } from './vendor-card';
import { vendors } from '@/lib/data/vendors';

describe('VendorCard', () => {
  const mockVendor = vendors[0];

  it('renders the vendor card with the correct information', () => {
    render(<VendorCard vendor={mockVendor} />);

    // Check that the vendor's name is displayed
    expect(screen.getByText(mockVendor.name)).toBeInTheDocument();

    // Check that the vendor's category is displayed
    expect(screen.getByText(mockVendor.category)).toBeInTheDocument();

    // Check that the vendor's location is displayed
    expect(screen.getByText(mockVendor.location)).toBeInTheDocument();

    // Check that the rating is displayed
    expect(screen.getByText(mockVendor.rating.toString())).toBeInTheDocument();

    // Check that the number of reviews is displayed
    expect(screen.getByText(`(${mockVendor.reviews})`)).toBeInTheDocument();

    // Check that the price range is displayed
    expect(screen.getByText(mockVendor.priceRange)).toBeInTheDocument();

    // Check that the verified badge is displayed if the vendor is verified
    if (mockVendor.verified) {
      expect(screen.getByText('Verified')).toBeInTheDocument();
    }

    // Check that the image is displayed with the correct alt text
    const image = screen.getByAltText(mockVendor.name);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', mockVendor.image);
  });
});
