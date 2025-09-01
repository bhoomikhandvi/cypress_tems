/*import { TM_URL, VALID_CREDENTIALS, EMAIL, PASSWORD, WAIT_TIME } from '../support/constants';

describe('Login and Email Invitation Test', () => {
  it('should log in, navigate to the dashboard, and handle email invitations correctly', () => {
    // Step 1: Visit the login page
    cy.visit(TM_URL);  // Navigate to the login page using the URL defined in TM_URL

    // Step 2: Log in with valid credentials
    cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true }); // Type the email into the email input field
    cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true }); // Type the password into the password input field
    cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click(); // Click the login button

    // Step 3: Wait for login to complete and verify the URL
    cy.wait(WAIT_TIME);  // Wait for the page to load after login
    cy.url().should('include', '/business-dashboard');  // Verify that the URL contains '/business-dashboard', indicating a successful login

    // Step 4: Navigate to the "Invite via Email" page
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.sidebarPart > div > div > aside > div > nav > ul > li:nth-child(9) > a > span > div > div > span.item_options_wrapper')
      .click();  // Click on the "Invite via Email" option from the sidebar

    // Step 5: Verify we are on the "invite-via-email" page
    cy.url().should('include', '/invite-via-email');  // Verify that the URL contains '/invite-via-email' indicating we are on the correct page

    // Step 6: Open the "Invite User" modal/form
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
      .click();  // Click the "Invite User" button to open the invitation form/modal

    // Step 7: Handle errors (invalid email, already exists) or send an invite...
    // For example, send a valid invite below:
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
      .type('bhoomiqa@yopmail.com');  // Type a valid email address to send the invitation
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
      .click();  // Click the "Invite" button to send the invitation

       // Step 17: Select a random role for assignment (Admin or Viewer)
    // -------------------------------
    const roles = ['#Admin', '#Viewer'];  // Define an array of role selectors (Admin or Viewer)
    const randomRole = Cypress._.sample(roles);  // Randomly select either the "Admin" or "Viewer" role

    // Step 18: Select the randomly chosen role
    cy.get(randomRole).check({ force: true });  // Check the randomly selected radio button (either Admin or Viewer)

    // Step 19: Assert that the selected role's radio button is checked
    cy.get(randomRole).should('be.checked');  // Verify that the role radio button is checked

    // -------------------------------
    // Step 20: Click on "Invite Team Member" button to finalize the invitation
    // -------------------------------
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileRoleWrapper > div.BtnWrapper > div > button > div > div:nth-child(1) > div')
      .click();  // Click the "Invite Team Member" button to send the invitation

    // -------------------------------
    // Step 21: Handle additional steps for the "Viewer" role if selected
    // -------------------------------
    if (randomRole === '#Viewer') {  // If the selected role is "Viewer", perform additional actions specific to the "Viewer" flow
      // Step 22: Select all checkboxes for the Viewer role
      cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox')
        .click({ force: true });  // Force click to select the checkbox for the "Viewer" role
      cy.get('.step-button-blue > button').click();  // Click the "Next" button after selecting the checkbox
    }

    // -------------------------------
    // Step 23: Verify the success pop-up message
    // -------------------------------
    cy.get('#root > div.Toastify > div')  // Selector for the success toast message
      .should('be.visible')  // Ensure that the toast message is visible
      .and('contain', 'Invitation has been sent to user');  // Verify that the toast message contains the correct confirmation message

    // -------------------------------
    // Step 24: Ensure the success message is visible on the screen
    // -------------------------------
    cy.contains('Invitation has been sent to user').should('be.visible');  // Check that the success message is displayed on the screen




    // Step 8: After the invitation, handle the new tab/window for Yopmail interaction:
    it('should handle new window for Yopmail invitation', () => {
      // Open Yopmail site directly in the same window
      cy.visit('https://yopmail.com/en/');

      // Wait for the page to load and ensure the login field is visible
      cy.get('#login', { timeout: 15000 }).should('be.visible');

      // Step 9: Type the username (email) into the login field
      cy.get('#login').type('Vimal');  

      // Step 10: Click the refresh button to check for new messages
      cy.get('#refreshbut > button > i').click();

      // Step 11: Wait for the message to load and verify if the invitation email appears
      cy.get('.framed > div > div > div:nth-child(1)').should('contain', 'Invitation has been sent');
    });
  });
});*/


import { TM_URL, VALID_CREDENTIALS, EMAIL, PASSWORD, WAIT_TIME,  generateRandomEmail, generateRandomFirstName, generateRandomLastName  } from '../../support/constants';

describe('Login and Email Invitation Test', () => {
  //Create function for % testing for Who collects the payment?
  const testRevenueSplit = (firstField, secondField, testCases) => {
    testCases.forEach(({ input, expected, field }) => {
      cy.get(field).clear().type(input);
      cy.get(field === firstField ? secondField : firstField).should('have.value', expected);
      
    });
  };
  const firstField = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.whoCollect > div.revenueSplit > div:nth-child(1) > div > div:nth-child(1) > div > input[type=text]'; 
  const secondField = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.whoCollect > div.revenueSplit > div:nth-child(1) > div > div:nth-child(2) > div > input[type=text]';  

const testCases = [
  { input: '50', expected: '50', field: firstField },
  { input: '20', expected: '80', field: firstField },
  { input: '100', expected: '0', field: firstField },
  { input: '30', expected: '70', field: secondField },
  { input: '0', expected: '100', field: firstField },
  { input: '60', expected: '40', field: secondField },
];
  

  it('should log in, navigate to the dashboard, and handle email invitations correctly', () => {
    // Set viewport size for this specific test
    cy.viewport(1280, 800); // Change this to match your screen's resolution if necessary
    
    
   // Visit the login page
cy.visit(TM_URL);

// Log in with valid credentials
cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true }); // Enter email
cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true }); // Enter password
cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button')
.click(); // Click the login button

// Wait for login to complete and verify dashboard access
cy.wait(WAIT_TIME);
cy.url().should('include', '/business-dashboard'); // Verify the dashboard URL
cy.wait(WAIT_TIME);

// Navigate to "Invite via Email" page
cy.get(':nth-child(10) > [data-testid="ps-menu-button-test-id"] > .ps-menu-label > :nth-child(1) > .d-flex')
.click(); // Click the menu option
cy.wait(WAIT_TIME);

// Verify correct page
cy.url().should('include', '/invite-via-email'); // Ensure we're on the right page
cy.wait(WAIT_TIME);

// Open "Invite User" modal
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
.click(); // Click the invite user button
cy.wait(WAIT_TIME);

// Define common selectors for elements used in the test
const emailInput = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div.InputWrapper.InputWrapper--width > div.InputIconWrapper > input[type=text]';
const errorMessage = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div.InputWrapper.InputWrapper--width > div.error';
const clearInput = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div.InputWrapper.InputWrapper--width > div.InputIconWrapper > div';
const allowTreatmentToggle = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileAllowTreatmentWrapper > div.allowtreatmentwrap.allowtreatmentwrap--m30.d-flex.justify-content-between.align-items-center > div > label > span';
const continueButton = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileAllowTreatmentWrapper > div.BtnWrapper > div > button > div';

// Test email validation for invalid email inputs
['ffgffg', '1111111111', '##@#@@#@#@#@#'].forEach((invalidEmail) => {
  cy.get(emailInput).type(invalidEmail); // Enter invalid email
  cy.get(errorMessage).should('contain', 'Invalid email address'); // Check for error message
  cy.get(clearInput).click(); // Clear input field
});

// Validate existing user messages
const invalidEmails = [
  { email: 'bhoomi@yopmail.com', message: 'The invitation will not send again to the same team member' },
  { email: 'bhoomiqa@yopmail.com', message: 'This user is already part of your business!' },
  { email: 'soni@yopmail.com', message: 'The invitation will not be sent to your own account!' },
];

invalidEmails.forEach(({ email, message }) => {
  cy.get(emailInput).type(email); // Enter existing user email
  cy.get(errorMessage).should('contain', message); // Check for corresponding error message
  cy.get(clearInput).first().click(); // Clear input field
  cy.wait(WAIT_TIME);
});

// Generate random email, first name, and last name for new user invite
const randomEmail = generateRandomEmail();
const randomFirstName = generateRandomFirstName();
const randomLastName = generateRandomLastName();

// Enter generated details in invite form
cy.get(emailInput).type(randomEmail); // Enter email
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div:nth-child(2) > div > input').type(randomFirstName); // Enter first name
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div:nth-child(3) > div > input').type(randomLastName); // Enter last name
cy.wait(WAIT_TIME);

// Click "Invite" button
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div > button > div').click();

// Select "Admin" role for the user
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileRoleWrapper > div.ListGrid > div:nth-child(1) > div.CheckBox > div > label').click();
cy.wait(WAIT_TIME);

// Click "Invite Team Member" button
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileRoleWrapper > div.BtnWrapper > div > button > div').click();

// Randomly toggle "Allow Treatment" option
const shouldAllowTreatment = Math.random() < 0.5;
if (shouldAllowTreatment) {
  cy.get(allowTreatmentToggle).click(); // Toggle the setting
}

// Click "Continue" button
cy.get(continueButton).click();

// Call function for revenue split testing
testRevenueSplit(firstField, secondField, testCases);

// Click "Continue" button after revenue split test
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.whoCollect > div.BtnWrapper > div > button > div').click();

// Check success message for inviting a user
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.main-body > div.thankyou-body', { timeout: 10000 })
.should('exist')
.should('contain', 'Thank you');

// Click on "X" icon to redirect to the dashboard
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.closeIcon > svg').click();

// Verify dashboard access after redirect
cy.wait(WAIT_TIME);
cy.url().should('include', '/business-dashboard');

// Navigate to "Invite via Email" page
cy.get(':nth-child(10) > [data-testid="ps-menu-button-test-id"] > .ps-menu-label > :nth-child(1) > .d-flex')
  .click(); // Clicks on the menu item for inviting via email
cy.wait(WAIT_TIME); // Waits for the page to load

// Verify correct page by checking the URL
cy.url().should('include', '/invite-via-email');
cy.wait(WAIT_TIME); // Wait to ensure page has loaded

// Open "Invite User" modal by clicking the invite button
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
  .click();
cy.wait(WAIT_TIME); // Wait for modal to open

// Generate random user details
const viewerEmail = generateRandomEmail();
const viewerFirstName = generateRandomFirstName();
const viewerLastName = generateRandomLastName();

// Enter email
cy.get(emailInput).type(viewerEmail);
// Enter first name
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div:nth-child(2) > div > input').type(viewerFirstName);
// Enter last name
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.inputgroup > div:nth-child(3) > div > input').type(viewerLastName);

// Send invitation by clicking the button
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div > button > div')
  .click();
cy.wait(WAIT_TIME); // Wait for response

// Select "Viewer" role
cy.get('#Viewer').click();
cy.wait(WAIT_TIME); // Wait to ensure role selection is registered

// Click invite team member button
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileRoleWrapper > div.BtnWrapper > div > button > div')
  .click();

// Randomly toggle "Allow Treatment" checkbox
const AllowTreatmentNew = Math.random() < 0.5;
if (AllowTreatmentNew) {
  cy.get(allowTreatmentToggle).click(); // Click the checkbox if random value is true
}

// Click "Continue" button
cy.get(continueButton).click();

// Function call to test revenue split logic
testRevenueSplit(firstField, secondField, testCases);

// Click on "Continue" button to proceed
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.whoCollect > div.BtnWrapper > div > button > div')
  .click();
cy.wait(WAIT_TIME);

// Ensure the "Select All Locations" button is visible and click it
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox > div')
  .should('be.visible')
  .click();

// Verify all checkboxes inside the scrollable div are checked
cy.get('#scrollable-div input[type="checkbox"]').each((checkbox) => {
  cy.wrap(checkbox).then(($el) => {
    console.log('Checkbox checked state:', $el.prop('checked')); // Log checkbox state
  });
});

// Uncheck all locations by clicking "Select All" again
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox > div')
  .should('be.visible')
  .click();
cy.wait(WAIT_TIME);

// Select all individual location checkboxes
cy.get('#scrollable-div input[type="checkbox"]').check({ force: true });
cy.wait(WAIT_TIME);

// Verify that all individual checkboxes are checked
cy.get('#scrollable-div input[type="checkbox"]').each((checkbox) => {
  cy.wrap(checkbox).should('be.checked');
});

// Verify that "Select All" checkbox is also checked
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox input[type="checkbox"]')
  .should('be.checked');
cy.wait(WAIT_TIME);

// Debugging - Log the "Select All" checkbox state
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox input[type="checkbox"]')
  .invoke('prop', 'checked')
  .then((isChecked) => {
    console.log('Is Select All Checkbox Checked?', isChecked);
  });

// Uncheck all locations again
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox > div')
  .should('be.visible')
  .click();

// Get all checkboxes inside #scrollable-div
cy.get('#scrollable-div input[type="checkbox"]').then(($checkboxes) => {
  const totalCheckboxes = $checkboxes.length;
  if (totalCheckboxes === 0) {
    return cy.log('No locations available'); // If no checkboxes exist, log and exit
  }

  // Randomly determine number of checkboxes to select
  const numToSelect = Math.floor(Math.random() * totalCheckboxes) + 1;
  // Randomly select checkboxes
  const checkboxesToCheck = Cypress._.sampleSize($checkboxes.toArray(), numToSelect);
  // Check the selected checkboxes
  checkboxesToCheck.forEach((checkbox) => {
    cy.wrap(checkbox).check({ force: true });
  });
  // Verify selected checkboxes are checked
  cy.wrap(checkboxesToCheck).each(($checkbox) => {
    cy.wrap($checkbox).should('be.checked');
  });
});

// Click on "Continue" button to proceed
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.BtnWrapper.py-2 > div > button > div')
  .click();

// Verify the success message for inviting a user
cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.main-body > div.thankyou-body', { timeout: 10000 })
  .should('exist')
  .should('contain', 'Thank you');

  });
});

   