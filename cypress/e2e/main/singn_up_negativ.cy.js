import { SIGNUP_URL, FIRST_NAME, LAST_NAME, EMAIL_sign, PASSWORD_sign, CONFIRM_PASSWORD, PHONE, TRAINING_ACADEMY_CHECKBOX, TERMS_CHECKBOX, SIGNUP_BUTTON, LOGIN_LINK, WAIT_TIME, VALID_USER, RECAPTCHA_IFRAME_SELECTOR, RECAPTCHA_TOKEN_SELECTOR } from '../support/constants';

describe('Sign-Up Form Validation', () => {
    beforeEach(() => {
      // Visit the sign-up page before each test
      cy.visit(SIGNUP_URL);
    });
  
    it('should show validation messages when the form is submitted without filling in any data', () => {
      // Submit the form without filling in any data
      cy.get(SIGNUP_BUTTON).click();
  
      // Check validation for the First Name field
      cy.get(FIRST_NAME).then(input => {
        cy.get('#fname-error', { timeout: 10000 })  // Adjust the selector if needed
          .should('be.visible')
          .and('contain', 'This field is required.');
      });
  
      // Check validation for the Last Name field
      cy.get(LAST_NAME).then(input => {
        cy.get('#lname-error', { timeout: 10000 })  // Adjust the selector if needed
          .should('be.visible')
          .and('contain', 'This field is required.');
      });
  
      // Check validation for the Email field
      cy.get(EMAIL_sign).then(input => {
       
        cy.get('#email-error', { timeout: 10000 })  // Adjust the selector if needed
          .should('be.visible')
          .and('contain', 'This field is required.');
      });
  
      // Check validation for the Password field
      cy.get(PASSWORD_sign).then(input => {
        
        cy.get('#password-error', { timeout: 10000 })  // Adjust the selector if needed
          .should('be.visible')
          .and('contain', 'This field is required.');
      });
  
      // Check validation for the Confirm Password field
      cy.get(CONFIRM_PASSWORD).then(input => {
        
        cy.get('#password_confirmation-error', { timeout: 10000 })  // Adjust the selector if needed
          .should('be.visible')
          .and('contain', 'This field is required.');
      });
  
      // Check validation for the Phone Number field
      cy.get(PHONE).then(input => {
        
        cy.get('#phone_no-error', { timeout: 10000 })  // Adjust the selector if needed
          .should('be.visible')
          .and('contain', 'Only valid phone no is allowed.');
      });
  
      
      
    });
  });
  describe('Sign-Up Form Validation', () => {
    beforeEach(() => {
      // Visit the sign-up page before each test
      cy.visit(SIGNUP_URL);
    });
  
    it('should show validation messages for Name, Email, Phone Number, and Terms and Conditions checkbox', () => {
    
      // Test for First Name Validation (Negative and Positive)
      cy.get(FIRST_NAME).clear().type('Jo');
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#fname-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Please enter at least 3 characters');
      
      // Positive First Name Test
      cy.get(FIRST_NAME).clear().type('JohnDoe'); // Valid name
      cy.get(SIGNUP_BUTTON).click();
      cy.wait(1500);  // Wait for any asynchronous UI updates
      /*cy.get('#fname-error').should('not.exist');  // No error for valid name*/
      
      // Test for Last Name Validation (Negative and Positive)
      cy.get(LAST_NAME).clear().type('Jo');  // Invalid, less than 3 characters
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#lname-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Please enter at least 3 characters');
      
      // Positive Last Name Test
      /*cy.get(LAST_NAME).clear().type('Doe'); // Valid name
      cy.get(SIGNUP_BUTTON).click();
      cy.wait(1500);  // Wait for asynchronous updates
      cy.get('#lname-error').should('not.exist');  // No error for valid name*/
      
      // Test for Email Validation (Negative and Positive)
      // Negative Scenarios
      cy.get(EMAIL_sign).clear().type('invalidemail');  // Invalid email without "@"
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#email-error', { timeout: 10000 })
        .should('be.visible')
       .and('contain', 'Please enter a valid email address.');
    
      cy.get(EMAIL_sign).clear().type('missingdomain@');  // Invalid email without domain
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#email-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Please enter a valid email address.');
    
      cy.get(EMAIL_sign).clear().type('@missinguser.com');  // Invalid email with no username
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#email-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Please enter a valid email address.');
    
      cy.get(EMAIL_sign).clear().type('test@.com');  // Invalid email with misplaced dot
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#email-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Please enter a valid email address.');
    
      cy.get(EMAIL_sign).clear().type('test@domain..com');  // Invalid email with double dots in domain
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#email-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Please enter a valid email address.');
      
      /*// Positive Scenarios
      cy.get(EMAIL_sign).clear().type('test@example.com'); // Valid email with standard format
      cy.get(SIGNUP_BUTTON).click();
      cy.wait(1500);  // Wait for any asynchronous UI updates
      cy.get('#email-error').should('not.exist');  // No error for valid email
    
      cy.get(EMAIL_sign).clear().type('user123@domain.com'); // Valid email with numbers in the username
      cy.get(SIGNUP_BUTTON).click();
      cy.wait(1500);  // Wait for asynchronous updates
      cy.get('#email-error').should('not.exist');  // No error for valid email
      
      cy.get(EMAIL_sign).clear().type('test.email@sub.domain.com'); // Valid email with subdomain
      cy.get(SIGNUP_BUTTON).click();
      cy.wait(1500);  // Wait for asynchronous updates
      cy.get('#email-error').should('not.exist');  // No error for valid email
    
      cy.get(EMAIL_sign).clear().type('special_chars_email!#@domain.com'); // Valid email with special characters in username
      cy.get(SIGNUP_BUTTON).click();
      cy.wait(1500);  // Wait for asynchronous updates
      cy.get('#email-error').should('not.exist');  // No error for valid email */
      
      // Test for Phone Number Validation (Negative and Positive)
      cy.get(PHONE).clear();
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error', { timeout: 10000 })
        .should('be.visible')
        .and('contain',  'This field is required.');
      
      cy.get(PHONE).clear().type('071234567');  // Invalid, less than 11 digits
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error', { timeout: 10000 })
        .should('be.visible')
        .should('include.text', 'Phone number must be 11 digits');
      
      cy.get(PHONE).clear().type('071234567891');  // Invalid, more than 11 digits
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error', { timeout: 10000 })
        .should('be.visible')
        .should('include.text', 'Phone number must be 11 digits');
      
      cy.get(PHONE).clear().type('07A23456789');  // Invalid, contains alphabetic character
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error', { timeout: 10000 })
        .should('be.visible')
        .should('include.text', 'Phone number can only contain digits');
      
      cy.get(PHONE).clear().type('07!23456789');  // Invalid, contains special character
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error', { timeout: 10000 })
        .should('be.visible')
        .should('include.text', 'Phone number can only contain digits');
      
      cy.get(PHONE).clear().type('07123456789');  // Valid phone number
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error').should('not.exist');  // No error for valid phone number
      
      cy.get(PHONE).clear().type('07000000000');  // Valid phone number with leading zeros
      cy.get(SIGNUP_BUTTON).click();
      cy.get('#phone_no-error').should('not.exist');  // No error for valid phone number
      
      // Fill in all fields with valid random data
      cy.get(FIRST_NAME).type(VALID_USER.firstName);
      cy.get(LAST_NAME).type(VALID_USER.lastName);
      cy.get(EMAIL_sign).type(VALID_USER.email);
      cy.get(PASSWORD_sign).type(VALID_USER.password);
      cy.get(CONFIRM_PASSWORD).type(VALID_USER.confirmPassword);
      cy.get(PHONE).type(VALID_USER.phone);
      
      // Do not check the Terms and Conditions checkbox
      cy.get(TERMS_CHECKBOX).should('not.be.checked'); // Ensure it's unchecked
      
      // Click the Sign-Up button
      cy.get(SIGNUP_BUTTON).click();
      
      // Assert that the validation message for Terms and Conditions checkbox is shown
      cy.get('#terms-error', { timeout: 10000 })  // Adjust this selector if needed
        .should('be.visible')
        .should('include.text', 'You must agree to the terms and conditions');
    });
  });
  