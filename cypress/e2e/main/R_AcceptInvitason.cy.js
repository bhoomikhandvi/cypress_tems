import { TM_URL, VALID_CREDENTIALS, INVALID_CREDENTIALS, EMAIL, PASSWORD, WAIT_TIME } from '../support/constants';

/*describe('Login and Email Invitation Test', () => {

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
      .type('bhoomiqa@yopmail.com');  // Type a valid email address to send the invitation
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
  });
});*/



describe('Invited User Login, Accept Invitation', () => {

  it('should log in, verify the invitation section, accept the invitation, and close the pop-up', () => {
    // Step 1: Visit the login page of the application
    cy.visit(TM_URL);

    //\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//
    // Step 2: Type the email of the invited user into the email field
    cy.get(EMAIL).type('bhoomiqa@yopmail.com', { force: true });

    // Step 3: Type the password for the invited user into the password field
    cy.get(PASSWORD).type('Test@123', { force: true });
    //\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//

    // Step 4: Click the login button to submit the login form
    cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click();

    // Step 5: Wait for the login to complete and the dashboard page to load
    cy.wait(WAIT_TIME);

    // Step 6: Verify that the user is redirected to the /business-dashboard page
    cy.url().should('include', '/business-dashboard');

    /*// Step 7: Verify that the invitation section is visible on the dashboard page
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.MainContentPart > div > div.InviteHeaderWrapper > div.business-carousel-main-container.team-invitation-wrapper > div > div.owl-stage-outer > div > div > div')
      .should('be.visible');  // Assert that the invitation section is visible

    // Step 8: Click the "Accept invitation" button to accept the invitation
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.MainContentPart > div > div.InviteHeaderWrapper > div.business-carousel-main-container.team-invitation-wrapper > div > div.owl-stage-outer > div > div > div > div > div.inviteContentWrapper > div.inviteBtnWrapper > div.step-button-blue.mt-4.mt-sm-0.step-enabled-button.false > button')
      .click();

    // Step 9: Wait for the pop-up to appear after accepting the invitation
    cy.wait(WAIT_TIME); // Wait for the pop-up to load, adjust WAIT_TIME as needed

   
    // Step 10: Click the "Cancel" button to close the pop-up
    cy.get('body > div:nth-child(31) > div > div > div > div.dynamic-content > div > div > div.cancle-button-modal > div > button')
      .click();  // Click the Cancel button to close the pop-up

    // Step 11: Verify that the pop-up is no longer visible (closed)
    cy.get('body > div:nth-child(31) > div > div')  // Ensure the pop-up is not visible anymore
      .should('not.exist');  // Assert that the pop-up no longer exists in the DOM

    // Step 12: Click the "Accept invitation" button again to proceed with acceptance
    cy.get('#root > div:nth-child(2) > div > div.container-fluid > div > div.MainContentPart > div > div.InviteHeaderWrapper > div.business-carousel-main-container.team-invitation-wrapper > div > div.owl-stage-outer > div > div > div > div > div.inviteContentWrapper > div.inviteBtnWrapper > div.step-button-blue.mt-4.mt-sm-0.step-enabled-button.false > button')
      .click();

    // Step 13: Click on the "Yes" button to accept the invitation and proceed
    cy.get('body > div:nth-child(31) > div > div > div > div.dynamic-content > div > div > div:nth-child(1) > div > button')
      .click(); // Click the "Yes" button to accept the invitation

    // Step 14: Verify that the "Invitation accepted" toast is visible
    cy.get('#root > div.Toastify > div')  // Selector for the toast notification
      .should('be.visible')  // Assert that the toast is visible
      .and('contain', 'Invitation accepted');  // Assert that the toast contains the correct message
*/
      //fore canform step 
     cy.get('.step-button-blue > button > :nth-child(1)').click()

     //Location and availability conform
      cy.get('#root > div.Main-set-up-wrapper > div > div.main-business-set-up-container > div:nth-child(1) > div.setUp-right-section').click()
      cy.get('#Main-BusinessLocation-page > div')  // Get all divs (locations) under #Main-BusinessLocation-page
      .then((locations) => {
        // Step 4: Get the number of location elements found
        const locationsCount = locations.length;

        // Step 5: Ensure that there are locations available to click
        if (locationsCount > 0) {
          // Step 6: Randomly select a location
          const randomIndex = Cypress._.random(locationsCount - 1);  // Randomly select an index from the available locations

          // Step 7: Get the randomly selected location div
          const selectedLocation = locations[randomIndex];

          // Step 8: Find the button inside the selected location (e.g., a button to click for that location)
          // Replace '.location-button' with the correct class or selector for the button within each location div
          cy.wrap(selectedLocation).find('document.querySelector(".RightIcon")') // Update this selector as per your HTML structure
            .click();  // Click the butto
         
        } else {
          // If no locations are found, log a message or fail the test
          cy.log('No locations found!');
        }
      }); 
  });
});
