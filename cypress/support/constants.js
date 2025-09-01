//login page
// Base URL for the application
export const BASE_URL = 'https://facesconsent.com/login'; 
export const TM_URL='https://staging2.facesconsent.com/sprint5/public/v1-update/login';

// Valid credentials for login
export const VALID_CREDENTIALS = {
  email: 'soni@yopmail.com',
  password: '123456'
};

// Invalid credentials for login
export const INVALID_CREDENTIALS = {
  email: 'bhomi@techerudite.com',
  password: 'Test#123'
};

// Selectors for login form elements (replace these with actual selectors)
export const EMAIL ='#email';   // The email field selector
export const PASSWORD ='#password'; // The password field selector
export const LOGIN ='#loginForm > div.form-group.text-center > input';     // The login button selector
export const WAIT_TIME = 1000;


//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------//


// Sign-Up Page URL
export const SIGNUP_URL = 'https://staging2.facesconsent.com/sprint4/public/register';

// Form field selectors
export const FIRST_NAME = '#signUpForm > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > input:nth-child(1)';
export const LAST_NAME = '#signUpForm > div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > input:nth-child(1)';
export const EMAIL_sign = 'div.form-group:nth-child(4) > input:nth-child(1)';
export const PASSWORD_sign = '#password';
export const CONFIRM_PASSWORD = '#signUpForm > div:nth-child(5) > div:nth-child(2) > div:nth-child(1) > input:nth-child(2)';
export const PHONE = '#phone_no';
export const TRAINING_ACADEMY_CHECKBOX = '#user-is-training-institute';
export const TERMS_CHECKBOX = '#agree-terms-and-conditions';
export const SIGNUP_BUTTON = 'div.text-center:nth-child(10)';
export const LOGIN_LINK = 'html body.js section.innerpg.contactpg.pt-5.pb-5 div.container-fluid div.row div.col-md-6.mmcc-auth-form div.contactform form#signUpForm div.acclink a';

// Utility function to generate random alphabetic strings (only characters)
export const generateRandomString = (length) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';  // Only alphabets
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// Generate a random alphabetic string of given length
export const generateRandomAlphaString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  return Array.from({ length }, () => characters[Math.floor(Math.random() * characters.length)]).join('');
};

// Function to generate a random first name
export const generateRandomFirstName = () => generateRandomAlphaString(6);

// Function to generate a random last name
export const generateRandomLastName = () => generateRandomAlphaString(8);

// Function to generate a random valid email
export const generateRandomEmail = () => {
  const randomName = generateRandomAlphaString(10);
  return `${randomName}@yopmail.com`;
};

// Function to generate random valid phone number (UK format)
export const generateRandomPhone = () => {
  const randomNumber = Math.floor(Math.random() * 10000000);
  return `07${randomNumber}`;
};

// Function to generate random password (both for password and confirm password)
export const generateRandomPassword = () => {
  const randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let result = '';
  for (let i = 0; i < 12; i++) {
    result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
  }
  return result;
};

// Generate a random user with all required fields
const generatedPassword = generateRandomPassword(); // Generate a random password

export const VALID_USER = {
  firstName: generateRandomString(6),  // Random first name (6 characters)
  lastName: generateRandomString(8),   // Random last name (8 characters)
  email: generateRandomEmail(),        // Random email
  password: generatedPassword,  // Random password
  confirmPassword: generatedPassword,  // Confirm password matches password
  phone: generateRandomPhone()         // Random UK phone number
};

//\/\/\/\INVITE "USER Who collects the payment?" test code/\/\/\/\//
//Create function for % testing for Who collects the payment?
export const firstField = ':nth-child(1) > .percent-input-container > input'; 
export const secondField = ':nth-child(2) > .percent-input-container > input';  

export const testCases = [
  { input: '50', expected: '50', field: firstField },
  { input: '20', expected: '80', field: firstField },
  { input: '100', expected: '0', field: firstField },
  { input: '30', expected: '70', field: secondField },
  { input: '0', expected: '100', field: firstField },
  { input: '60', expected: '40', field: secondField },
];

export const testRevenueSplit = (firstField, secondField, testCases) => {
  testCases.forEach(({ input, expected, field }) => {
    cy.get(field).clear().type(input);
    cy.get(field === firstField ? secondField : firstField)
      .should('have.value', expected);
  });
};


//manage tem member//
export const selectNonOwnerUser = () => {
  let uniqueUsers = new Set();
  let selectedUser = null;

  return cy
    .get('#scrollable-div > div > div > div > div.ListGrid > div')
    .each(($userContainer) => {
      cy.wrap($userContainer)
        .find('div.contentWrapper')
        .invoke('text')
        .then((userText) => {
          userText = userText.trim();
          if (userText) {
            uniqueUsers.add(userText);
          }
        });
    })
    .then(() => {
      // Filter users to exclude "owner" roles
      let nonOwnerUsers = [...uniqueUsers].filter(
        (user) => !user.toLowerCase().includes('owner')
      );

      // Select the first non-owner user
      if (nonOwnerUsers.length > 0) {
        selectedUser = nonOwnerUsers[0];
        cy.task('log', `Selected User: ${selectedUser}`);

        // Click on the appropriate chevron icon for the selected user
        cy.get('#scrollable-div > div > div > div > div.ListGrid > div')
          .contains(selectedUser)
          .closest('.ListGridItemContentWrapper')
          .find('.IconWrapper > .MuiAvatar-root')
          .click();
      }

      return cy.wrap(selectedUser);
    });
};


//////// CONSTANT FOR LIVE ///////

export const staging_3 = 'https://staging3.facesconsent.com/login';

// Valid credentials for login
export const  CREDENTIALS_LIVE= {
  email: 'Techeruditeqa2@outlook.com',
  password: 'Techqa@123'
};
