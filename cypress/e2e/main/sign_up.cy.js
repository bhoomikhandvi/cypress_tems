/*import { SIGNUP_URL, FIRST_NAME, LAST_NAME, EMAIL_sign, PASSWORD_sign, CONFIRM_PASSWORD, PHONE, TRAINING_ACADEMY_CHECKBOX, TERMS_CHECKBOX, SIGNUP_BUTTON, LOGIN_LINK, WAIT_TIME, VALID_USER } from '../support/constants';

describe('Sign Up Process - Email Field', () => {

  // Positive scenario: Sign up with a valid email
  it('should sign up successfully with a valid email', () => {
    cy.visit(SIGNUP_URL);

    cy.wait(WAIT_TIME);

    // Fill out the form with randomly generated data
    cy.get(FIRST_NAME).type(VALID_USER.firstName, { force: true });  // Random first name
    cy.get(LAST_NAME).type(VALID_USER.lastName, { force: true });    // Random last name
    cy.get(EMAIL_sign).type(VALID_USER.email, { force: true });      // Random valid email
    cy.get(PASSWORD_sign).type(VALID_USER.password, { force: true });  // Random password
    cy.get(CONFIRM_PASSWORD).type(VALID_USER.confirmPassword, { force: true });  // Same as password
    cy.get(PHONE).type(VALID_USER.phone, { force: true });          // Random phone

    // Check the boxes
    cy.get(TRAINING_ACADEMY_CHECKBOX).check({ force: true });
    cy.get(TERMS_CHECKBOX).check({ force: true });

    // Click the Sign-Up button
    cy.get(SIGNUP_BUTTON).click();

    cy.wait(WAIT_TIME);

    // Assert successful redirection to the login page (or success page)
    cy.url({ timeout: 15000 }).should('include', '/login');  // Adjust according to actual redirection URL
  });

});*/
import { SIGNUP_URL, FIRST_NAME, LAST_NAME, EMAIL_sign, PASSWORD_sign, CONFIRM_PASSWORD, PHONE, TRAINING_ACADEMY_CHECKBOX, TERMS_CHECKBOX, SIGNUP_BUTTON, LOGIN_LINK, WAIT_TIME, VALID_USER, RECAPTCHA_IFRAME_SELECTOR, RECAPTCHA_TOKEN_SELECTOR } from '../support/constants';

describe('Sign Up Process - Email Field', () => {

  // Positive scenario: Sign up with a valid email
  it('should sign up successfully with a valid email and handle reCAPTCHA', () => {
    cy.visit(SIGNUP_URL);

    cy.wait(WAIT_TIME);

    // Fill out the form with randomly generated data
    cy.get(FIRST_NAME).type(VALID_USER.firstName, { force: true });  // Random first name
    cy.get(LAST_NAME).type(VALID_USER.lastName, { force: true });    // Random last name
    cy.get(EMAIL_sign).type(VALID_USER.email, { force: true });      // Random valid email
    cy.get(PASSWORD_sign).type(VALID_USER.password, { force: true });  // Random password
    cy.get(CONFIRM_PASSWORD).type(VALID_USER.confirmPassword, { force: true });  // Same as password
    cy.get(PHONE).type(VALID_USER.phone, { force: true });          // Random phone

    // Check the boxes
    cy.get(TRAINING_ACADEMY_CHECKBOX).check({ force: true });
    cy.get(TERMS_CHECKBOX).check({ force: true });

    // Click the Sign-Up button to trigger reCAPTCHA
    cy.get(SIGNUP_BUTTON).click();

    // Wait for the reCAPTCHA iframe to appear and validate that it's there
    cy.get(RECAPTCHA_IFRAME_SELECTOR, { timeout: 15000 }).should('be.visible');

    // Option 1: Mocking the reCAPTCHA token (if you're not using actual reCAPTCHA)
    // This simulates the reCAPTCHA token being returned after validation.
    cy.window().then((win) => {
      // Mock the grecaptcha.execute method
      cy.stub(win.grecaptcha, 'execute').resolves('mocked-recaptcha-token');
    });

    // Option 2: If you want to fetch the actual token after the reCAPTCHA challenge completes
    // Wait for the token to appear in the input field where it is stored
    cy.get(RECAPTCHA_TOKEN_SELECTOR, { timeout: 15000 }).should('not.have.value', '').then(($tokenInput) => {
      const recaptchaToken = $tokenInput.val();  // Get the reCAPTCHA token

      // Log the token (for debugging)
      cy.log('Fetched reCAPTCHA Token:', recaptchaToken);

      // Set the reCAPTCHA token into the hidden input field (if needed)
      cy.get('#token').clear().type(recaptchaToken);  // Assuming the token is stored in #token field

      // Continue with form submission after setting the token
      cy.get(SIGNUP_BUTTON).click();
    });

    // Wait for the form submission and redirect
    cy.wait(WAIT_TIME);

    // Assert successful redirection to the login page (or success page)
    cy.url({ timeout: 15000 }).should('include', '/login');  // Adjust according to actual redirection URL
  });

});
