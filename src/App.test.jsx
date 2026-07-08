import { render, screen, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import App from './App.jsx';

describe('Shepan Island seafood landing page', () => {
  test('renders the required primary sections', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByTestId('hero-video-background')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /八“鲜”过海.*蛇蟠岛海鲜/i, level: 1 })).toBeInTheDocument();
    expect(screen.getByText('海味矩阵')).toBeInTheDocument();
    expect(screen.getAllByText('团队主理').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('navigation', { name: /主导航/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /联系洽谈/i })).toHaveAttribute('href', '#contact');

    expect(screen.getByRole('region', { name: /产品介绍/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /产品展示/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /产品优势/i })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  test('shows product cards backed by local image assets', () => {
    render(<App />);

    const showcase = screen.getByRole('region', { name: /产品展示/i });
    const productCards = within(showcase).getAllByRole('article');
    expect(productCards).toHaveLength(6);

    const images = within(showcase).getAllByRole('img');
    expect(images).toHaveLength(6);
    images.forEach((image) => {
      expect(image).toHaveAttribute('src', expect.stringMatching(/^\/products\/product-/));
      expect(image).toHaveAccessibleName();
    });
  });

  test('reflects the team identity across the page', () => {
    render(<App />);

    const teamMentions = screen.getAllByText(/八“鲜”过海团队/);
    expect(teamMentions.length).toBeGreaterThanOrEqual(3);
    expect(screen.getByText('八“鲜”过海团队主理')).toBeInTheDocument();
  });
});
