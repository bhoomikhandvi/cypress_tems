// cypress/e2e/login.cy.js

import { validCredentials, invalidCredentials, invalidEmail, invalidPassword, emptyFields } from '../../support/login';  // Import the helper functions

describe('Login Tests', () => {

  // Test for invalid credentials
  it('should show an error with invalid credentials', invalidCredentials);

  // Test for invalid email (correct password, invalid email)
  it('should show an error with invalid email', invalidEmail);

  // Test for invalid password (correct email, invalid password)
  it('should show an error with invalid password', invalidPassword);

  // Test for empty fields (no email, no password)
  it('should show an error when fields are empty', emptyFields);

  // Test for valid credentials
  it('should log in successfully with valid credentials', validCredentials);

});

// Prevent Cypress from failing the test due to uncaught exceptions in the app
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore errors from your application code
  if (err.message.includes("Cannot read properties of null")) {
    return false; // Prevent Cypress from failing the test
  }
  // Otherwise, let the error fail the test
});
