//EMAIL INVITE ACCEPT //
 import { TM_URL, VALID_CREDENTIALS, INVALID_CREDENTIALS, EMAIL, PASSWORD, WAIT_TIME } from '../support/constants';
 
 describe('Login and Email Invitation Test', () => {
 
   it('should log in, navigate to dashboard, and handle email invitations correctly', () => {
     
     // -------------------------------
     // Step 1: Visit the login page
     // -------------------------------
     cy.visit(TM_URL);  // Navigate to the login page using the URL defined in TM_URL
 
     // -------------------------------
     // Step 2: Log in with valid credentials
     // -------------------------------
     cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true }); // Type the email into the email input field
     cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true }); // Type the password into the password input field
     cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click(); // Click the login button
 
     // -------------------------------
     // Step 3: Wait for login to complete and verify the URL
     // -------------------------------
     cy.wait(WAIT_TIME);  // Wait for the page to load after login
     cy.url().should('include', '/business-dashboard');  // Verify that the URL contains '/business-dashboard', indicating a successful login
 
     // -------------------------------
     // Step 4: Navigate to the "Invite via Email" page
     // -------------------------------
     cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.sidebarPart > div > div > aside > div > nav > ul > li:nth-child(9) > a > span > div > div > span.item_options_wrapper')
       .click();  // Click on the "Invite via Email" option from the sidebar
 
     // -------------------------------
     // Step 5: Verify we are on the "invite-via-email" page
     // -------------------------------
     cy.url().should('include', '/invite-via-email');  // Verify that the URL contains '/invite-via-email' indicating we are on the correct page
 
     // -------------------------------
     // Step 6: Open the "Invite User" modal/form
     // -------------------------------
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
       .click();  // Click the "Invite User" button to open the invitation form/modal
 
     // -------------------------------
     // Negative Scenario: Invalid Email Address
     // -------------------------------
     // Step 7: Type an invalid email address into the email input field
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
       .type('bhoomiqayopmail.com');  // Type an invalid email address to trigger error handling
 
     // Step 8: Click the "Invite" button to attempt sending an invitation with the invalid email
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
       .click();  // Click the "Invite" button to trigger email validation
 
     // Step 9: Verify that the error message for invalid email is displayed
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div.error', { timeout: 10000 })
       .should('be.visible')  // Ensure the error message is visible in the UI
       .and('contain', 'Invalid email address');  // Check that the error message contains the text "Invalid email address"
 
     // Step 10: Clear the email input field after the error
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
       .clear();  // Clear the email input field to prepare for the next test
 
     // -------------------------------
     // Negative Scenario: Email Already Exists
     // -------------------------------
     // Step 11: Type an email that already exists in the system
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
       .type('petyjonas3@yopmail.com');  // Type an email address that is already registered in the system
 
     // Step 12: Click the "Invite" button to attempt sending an invitation with an already existing email
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
       .click();  // Click the "Invite" button to trigger the email validation
 
     // Step 13: Verify that the error toast for existing email is displayed
     cy.get('#root > div.Toastify > div', { timeout: 10000 })  // Wait for the error toast notification
       .should('be.visible')  // Ensure the error toast is visible on the screen
       .and('contain', 'This user is already part of your business!');  // Assert that the toast message contains the correct error message
 
     // Step 14: Clear the email input field after the error
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
       .clear();  // Clear the email input field to prepare for the next test
 
     // -------------------------------
     // Positive Scenario: Valid Email Invitation
     // -------------------------------
     // Step 15: Type a valid email address into the email input field
 
      //\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
       .type('ram1@g2iyxy9w.mailosaur.net');  // Type a valid email address to send the invitation
     //\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//
 
 
     // Step 16: Click the "Invite" button to send the invitation
     cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
       .click();  // Click the "Invite" button to send the invitation
 
     // -------------------------------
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
     cy.log('bhoomi');
    });
 });
 



// cypress/integration/invite-link.spec.js

const MailosaurClient = require("mailosaur");

describe('Email Invite Test', () => {
  const serverId = 'g2iyxy9w'; // Mailosaur server ID
  const apiKey = 'BltNUD3mMTcpt3auhzJd8r2zl2QwjX70'; // Your Mailosaur API key
  const inbox = 'ram1@g2iyxy9w.mailosaur.net'; // Your predefined Mailosaur inbox address

  it('should click on the invite link from the email', () => {
    const client = new MailosaurClient(apiKey);

    // Get the latest email sent to the predefined inbox
    client.messages.get(serverId, {
      sentTo: inbox
    }).then((email) => {
      // Extract the invite link from the email body (assuming it's a simple link)
      const inviteLink = email.messages[0].html.body.match(/https?:\/\/[^\s]+/)[0];

      // Output the invite link (for debugging purposes)
      cy.log('Invite Link: ', inviteLink);

      // Visit the invite link in Cypress
      cy.visit(inviteLink);

      // Now you can add assertions or interact with the page as needed.
      cy.url().should('include', '/business-dashboard'); // Adjust the path as needed
    });
  });
});
