import { TM_URL, VALID_CREDENTIALS, INVALID_CREDENTIALS, EMAIL, PASSWORD, WAIT_TIME } from '../support/constants';

describe('Login and Email Invitation Test', () => {

  it('should log in, navigate to dashboard, and handle email invitations correctly', () => {
    // Step 1: Visit the login page
    cy.visit(TM_URL);

    // Step 2: Try logging in with valid credentials (as defined in VALID_CREDENTIALS)
    cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true }); // Type the email into the email input field
    cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true }); // Type the password into the password input field
    cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click(); // Click the login button

    // Step 3: Wait for the login process to complete and check the URL for dashboard
    cy.wait(WAIT_TIME); // Wait for the page to load after login
    cy.url().should('include', '/business-dashboard'); // Ensure the URL contains '/business-dashboard', indicating login success

    // Step 4: Navigate to "Invite via Email" page
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.sidebarPart > div > div > aside > div > nav > ul > li:nth-child(9) > a > span > div > div > span.item_options_wrapper')
      .click(); // Click the "Invite via Email" option from the sidebar

    // Step 5: Verify that we are on the "invite-via-email" page
    cy.url().should('include', '/invite-via-email'); // Ensure the URL contains '/invite-via-email' page

    // Step 6: Open the "Invite User" modal/form
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
      .click(); // Click the "Invite User" button to open the modal

    // -------------------------------
    // Negative Scenario: Invalid Email Address
    // -------------------------------
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
      .type('bhoomiqayopmail.com'); // Use an invalid email address to test error scenario
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
      .click(); // Click the "Invite" button to try sending an invite with the invalid email
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div.error', { timeout: 10000 })
      .should('be.visible') // Verify that the error message is visible
      .and('contain', 'Invalid email address'); // Check that the error message contains "Invalid email address"
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
      .clear(); // Clear the email input field for the next test

    // -------------------------------
    // Negative Scenario: Email Already Exists
    // -------------------------------
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
      .type('petyjonas3@yopmail.com'); // Use an email that already exists in the system
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
      .click(); // Click the "Invite" button to try sending an invite with an already registered email
    cy.get('#root > div.Toastify > div', { timeout: 10000 }) // Increase timeout for waiting for toast notification
      .should('be.visible') // Ensure the toast notification is visible
      .and('contain', 'This user is already part of your business!'); // Check that the toast contains the appropriate error message
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
      .clear(); // Clear the email input field for the next test

    // -------------------------------
    // Positive Scenario: Valid Email Invitation
    // -------------------------------
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.InputWrapper > div > input[type=text]')
      .type('vimal@yopmail.com'); // Use a valid email address to send the invitation
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.emailVerificationBody > div.BtnWrapper > div')
      .click(); // Click the "Invite" button to send the invitation
    
    // -------------------------------
    // Step 10: Select a random role for assignment (Admin or Viewer)
    // -------------------------------
    const roles = ['#Admin', '#Viewer']; // Array containing the role selectors
    const randomRole = Cypress._.sample(roles); // Randomly select either "Admin" or "Viewer" role

    // Select the randomly chosen radio button
    cy.get(randomRole).check({ force: true }); // Click the randomly selected role radio button

    // Assert that the radio button is selected
    cy.get(randomRole).should('be.checked'); // Ensure that the radio button is checked

    // -------------------------------
    // Step 11: Click on "Invite Team Member" Button
    // -------------------------------
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45.DefileRoleWrapper > div.BtnWrapper > div > button > div > div:nth-child(1) > div')
      .click(); // Click the "Invite Team Member" button to finalize the invitation

      // -------------------------------
    // Step 24: Check if 'Viewer' role is selected, if so, handle additional steps
    // -------------------------------
    if (randomRole === '#Viewer') {  // If the selected role is Viewer, execute additional steps
      // If the role selected is 'Viewer', execute additional steps specific to the Viewer flow
      cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.padding45 > div.ListGrid > div.ListGridItem.selectallbtn > div.CheckBox')
        .click({ force: true });  // Force click to ensure it selects the checkbox for the Viewer role
      cy.get('.step-button-blue > button').click();  // Click the next button after selecting the checkbox
    }

    // -------------------------------
    // Step 25: Verify the success pop-up with the confirmation message
    // -------------------------------
    cy.get('#root > div.Toastify > div')  // Selector for the success toast
      .should('be.visible')  // Ensure the toast is visible
      .and('contain', 'Invitation has been sent to user');  // Assert that the toast contains the correct success message

    // Step 26: Ensure the "Invitation has been sent" success message is visible
    cy.contains('Invitation has been sent to user').should('be.visible');  // Ensure the success message is visible on the screen
  });
});


describe('Invited User Login, Reject ', () => {

  it('should log in, verify the invitation section, reject the invitation, and close the pop-up', () => {
    // Step 1: Visit the login page
    cy.visit(TM_URL);

    // Step 2: Type in the credentials for the invited user
    cy.get(EMAIL).type('Vimal@yopmail.com', { force: true }); // Type the email of the invited user
    cy.get(PASSWORD).type('Test@123', { force: true }); // Type the password of the invited user

    // Step 3: Click the login button to submit the login form
    cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click();

    // Step 4: Wait for the login to complete and the dashboard page to load
    cy.wait(WAIT_TIME);

    // Step 5: Verify that the user is redirected to the /business-dashboard page
    cy.url().should('include', '/business-dashboard'); // Ensure the URL contains '/business-dashboard'

    // Step 6: Verify that the section with invitation is visible on the dashboard
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.MainContentPart > div > div.InviteHeaderWrapper > div.business-carousel-main-container.team-invitation-wrapper > div > div.owl-stage-outer > div > div > div')
      .should('be.visible'); // Assert that the invitation section is visible

    // Click on the reject invitation button (negative test case)
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.MainContentPart > div > div.InviteHeaderWrapper > div.business-carousel-main-container.team-invitation-wrapper > div > div.owl-stage-outer > div > div > div > div > div.inviteContentWrapper > div.inviteBtnWrapper > div.step-button-gray.step-enabled-button.false > button')
      .click(); // Click the "Reject Invitation" button

    // Step 8: Wait for the pop-up to appear after rejecting the invitation
    cy.wait(WAIT_TIME); // Wait for the pop-up to load, adjust WAIT_TIME as needed

    // Step 9: Verify that the pop-up is visible
    cy.get('body > div:nth-child(33) > div > div > div > div.dynamic-content') // Ensure the pop-up is visible
      .should('be.visible'); // Assert that the pop-up is visible

    // Step 10: Click the "Cancel" button to close the pop-up
    cy.get('body > div:nth-child(33) > div > div > div > div.dynamic-content > div > div > div.cancle-button-modal > div > button')
      .click(); // Click the Cancel button to close the pop-up

    // Step 11: Verify that the pop-up is no longer visible (closed)
    cy.get('body > div:nth-child(33) > div > div') // Ensure the pop-up is not visible anymore
      .should('not.exist'); // Assert that the pop-up no longer exists in the DOM

    // Step 12: Click the "Reject Invitation" button again to proceed with rejecting the invitation
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.MainContentPart > div > div.InviteHeaderWrapper > div.business-carousel-main-container.team-invitation-wrapper > div > div.owl-stage-outer > div > div > div > div > div.inviteContentWrapper > div.inviteBtnWrapper > div.step-button-gray.step-enabled-button.false > button')
      .click(); // Click the "Reject Invitation" button again

    // Click the "Yes" button to confirm rejecting the invitation
    cy.get('body > div:nth-child(33) > div > div > div > div.dynamic-content > div > div > div.delete-button-modal > div > button')
      .click(); // Click the "Yes" button to confirm rejecting the invitation

    // Step 14: Verify that the "Invitation rejected" toast is visible
    cy.get('#root > div.Toastify > div') // Selector for the toast notification
      .should('be.visible') // Assert that the toast is visible
      .and('contain', 'Invitation Declined'); // Assert that the toast contains the correct message ("Invitation Declined")
  });
});
