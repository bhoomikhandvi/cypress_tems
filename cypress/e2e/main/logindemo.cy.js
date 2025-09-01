import { BASE_URL, VALID_CREDENTIALS, INVALID_CREDENTIALS, EMAIL, PASSWORD, LOGIN, WAIT_TIME } from '../support/constants';

describe('Login Test', () => {
  
  // Negative scenario: Invalid credentials (invalid email and password)
  it('should show an error with invalid credentials', () => {
    cy.visit(BASE_URL);

    // Wait for the specified WAIT_TIME
    cy.wait(WAIT_TIME);  // Optional wait time

    cy.get(EMAIL).type(INVALID_CREDENTIALS.email, { force: true });
    cy.get(PASSWORD).type(INVALID_CREDENTIALS.password, { force: true });

    // Submit the form
    cy.get(LOGIN).click();

    // Assert that an error message is displayed
    cy.get('#alert-message-container', { timeout: 10000 }) // Increase timeout
      .should('be.visible')
      .and('contain', 'User with this email does not exists!');
  });

  // Negative scenario: Invalid email (correct password, invalid email)
  it('should show an error with invalid email', () => {
    cy.visit(BASE_URL);

    // Wait for the specified WAIT_TIME
    WAIT_TIME; // Optional wait time

    // Enter invalid email and valid password
    cy.get(EMAIL).type(INVALID_CREDENTIALS.email, { force: true });
    cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true });

    // Submit the form
    cy.get(LOGIN).click();
    WAIT_TIME;

    // Assert that an error message is displayed
    cy.get('#alert-message-container', { timeout: 10000 }) // Increase timeout
      .should('be.visible')
      .and('contain', 'User with this email does not exists!');
    WAIT_TIME;
  });

  // Negative scenario: Invalid password (correct email, invalid password)
  it('should show an error with invalid password', () => {
    cy.visit(BASE_URL);

    // Wait for the specified WAIT_TIME
    WAIT_TIME;  // Optional wait time

    // Enter valid email and invalid password
    cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true });
    cy.get(PASSWORD).type(INVALID_CREDENTIALS.password, { force: true });

    // Submit the form
    cy.get(LOGIN).click();
    WAIT_TIME;

    // Assert that an error message is displayed
    cy.get('#alert-message-container > div.alert.alert-danger.alert-block', { timeout: 10000 }) // Increase timeout
      .should('be.visible')
      .and('contain', 'Invalid password!');
    WAIT_TIME;
  });

  // Negative scenario: Empty fields (no email, no password)
  it('should show an error when fields are empty', () => {
    cy.visit(BASE_URL);

    // Wait for the specified WAIT_TIME
    WAIT_TIME;  // Optional wait time

    // Submit the form with empty fields
    cy.get(LOGIN).click();
    WAIT_TIME;
    // Assert that error messages are displayed
    cy.get('#email-error').should('be.visible').and('contain', 'This field is required.');
    cy.get('#password-error').should('be.visible').and('contain', 'This field is required.');
    WAIT_TIME;
  });
  

  // Positive scenario: Valid credentials
  it('should log in successfully with valid credentials', () => {
    cy.visit(BASE_URL);

    // Wait for the specified WAIT_TIME
    WAIT_TIME; // Optional wait time

    // Enter valid email and password
    cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true });
    cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true });

    // Submit the form
    cy.get(LOGIN).click();
    WAIT_TIME;
    // Assert that the user is redirected to the dashboard or home page
    cy.url({ timeout: 15000 }).should('include', '/business-dashboard');

    WAIT_TIME;
  });

});

// Prevent Cypress from failing the test due to uncaught exceptions in the app
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore errors from your application code
  if (err.message.includes("Cannot read properties of null")) {
    return false; // Prevent Cypress from failing the test
  }
  // Otherwise, let the error fail the test
});