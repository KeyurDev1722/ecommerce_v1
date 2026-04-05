import { slugify, uniqueSlug } from '../utils/slugify';

describe('slugify', () => {
  it('converts to lowercase with hyphens', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('removes special characters', () => {
    expect(slugify('Product (New!) #1')).toBe('product-new-1');
  });

  it('handles multiple spaces', () => {
    expect(slugify('  multiple   spaces  ')).toBe('multiple-spaces');
  });

  it('handles already-slugified strings', () => {
    expect(slugify('already-slugified')).toBe('already-slugified');
  });
});

describe('uniqueSlug', () => {
  it('generates a unique slug with timestamp', () => {
    const slug = uniqueSlug('My Product');
    expect(slug).toMatch(/^my-product-\d+$/);
  });
});
