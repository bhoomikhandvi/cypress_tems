// cypress/support/login.js

import { BASE_URL, EMAIL, PASSWORD, LOGIN, WAIT_TIME, INVALID_CREDENTIALS, VALID_CREDENTIALS } from './constants';  // Import constants from the constants file

// Function to log in with given credentials
export const login = (email, password) => {
  cy.visit(BASE_URL); // Visit the login page

  // Wait for the specified WAIT_TIME
  cy.wait(WAIT_TIME);

  // Enter email and password
  cy.get(EMAIL).type(email, { force: true });
  cy.get(PASSWORD).type(password, { force: true });

  // Submit the form
  cy.get(LOGIN).click();

  // Wait after form submission
  cy.wait(WAIT_TIME);
};

// Scenario: Invalid credentials (invalid email and password)
export const invalidCredentials = () => {
  login(INVALID_CREDENTIALS.email, INVALID_CREDENTIALS.password);  // Use login function with invalid credentials

  // Assert that an error message is displayed
  cy.get('#alert-message-container', { timeout: 10000 }) // Increase timeout
    .should('be.visible')
    .and('contain', 'User with this email does not exists!');
};

// Scenario: Invalid email (correct password, invalid email)
export const invalidEmail = () => {
  login(INVALID_CREDENTIALS.email, VALID_CREDENTIALS.password);  // Use login function with invalid email

  // Assert that an error message is displayed
  cy.get('#alert-message-container', { timeout: 10000 }) // Increase timeout
    .should('be.visible')
    .and('contain', 'User with this email does not exists!');
};

// Scenario: Invalid password (correct email, invalid password)
export const invalidPassword = () => {
  login(VALID_CREDENTIALS.email, INVALID_CREDENTIALS.password);  // Use login function with invalid password

  // Assert that an error message is displayed
  cy.get('#alert-message-container > div.alert.alert-danger.alert-block', { timeout: 10000 }) // Increase timeout
    .should('be.visible')
    .and('contain', 'Invalid password!');
};

// Scenario: Empty fields (no email, no password)
export const emptyFields = () => {
  cy.visit(BASE_URL); // Navigate to the login page

  // Wait for the specified WAIT_TIME
  cy.wait(WAIT_TIME);  // Optional wait time

  // Submit the form with empty fields
  cy.get(LOGIN).click();

  // Assert that error messages are displayed
  cy.get('#email-error').should('be.visible').and('contain', 'This field is required.');
  cy.get('#password-error').should('be.visible').and('contain', 'This field is required.');
};

// Scenario: Valid credentials
export const validCredentials = () => {
  login(VALID_CREDENTIALS.email, VALID_CREDENTIALS.password);  // Use login function with valid credentials

  // Assert that the user is redirected to the dashboard or home page
  cy.url({ timeout: 15000 }).should('include', '/business-dashboard');
};
