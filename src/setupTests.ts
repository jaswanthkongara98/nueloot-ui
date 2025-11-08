import '@testing-library/jest-dom';

// Provide window.matchMedia in JSDOM test environment
if (!window.matchMedia) {
  // @ts-ignore - augmenting jsdom window
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}