// Global test setup (Vitest + React Testing Library)
// You can add global mocks here if needed

import '@testing-library/jest-dom';

// Ensure localStorage exists in tests
let localStorageMock: any;
try {
  localStorageMock = window.localStorage;
} catch (e) {
  localStorageMock = {
    _store: {} as Record<string, string>,
    getItem(key: string) { return this._store[key] || null; },
    setItem(key: string, value: string) { this._store[key] = value; },
    removeItem(key: string) { delete this._store[key]; },
    clear() { this._store = {}; }
  };
  Object.defineProperty(window, 'localStorage', { value: localStorageMock, configurable: true });
}
