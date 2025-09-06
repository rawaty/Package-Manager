// Test setup file for Jest
// This file runs before all tests

// Mock console methods to reduce test output noise
global.console = {
    ...console,
    // Uncomment to disable console.log in tests
    // log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};

// Setup test environment
process.env.NODE_ENV = 'test';
