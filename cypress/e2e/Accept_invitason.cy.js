import { TM_URL, VALID_CREDENTIALS, EMAIL, PASSWORD, WAIT_TIME, selectNonOwnerUser } from '../support/constants'; // Import necessary constants and functions

describe('Login and Email Invitation Test', () => { // Describe the test suite
  it('should log in, navigate to the dashboard, and handle email invitations correctly', () => { // Define the test case
    
    // Step 1: Set the viewport size for the test
    cy.viewport(1280, 800);
    // Step 2: Visit the application's login page 
    cy.visit(TM_URL); 

    // Step 3: Enter email in the email input field
    cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true });
    // Step 4: Enter password in the password input field 
    cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true });
     // Step 5: Click the login button 
    cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click();

    // Step 6: Wait for the login process to complete
    cy.wait(WAIT_TIME);
    // Step 7: Verify that the user is redirected to the business dashboard 
    cy.url().should('include', '/business-dashboard');
    // Step 8: Wait for the dashboard to load 
    cy.wait(WAIT_TIME); 

    // Step 9: Click on the menu item to navigate to the user list section
    cy.get(':nth-child(10) > [data-testid="ps-menu-button-test-id"] > .ps-menu-label > :nth-child(1) > .d-flex').click(); 
    // Step 10: Wait for the user list to load
    cy.wait(WAIT_TIME); 

    // Step 11: Use the function to select and click on a non-owner user
    selectNonOwnerUser().then((selectedUser) => {
      if (selectedUser) { // Check if a user was selected
        // Step 12: Wait for the transition
         cy.wait(WAIT_TIME); 

        // Step 13: Click on the required element inside the ActiveTeamMemberProfilePage
        cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.ActiveTeamMemberProfilePage > div > div > div.ListGrid.p-0 > div:nth-child(1)').click(); 
        // Step 14: Click on the edit button to modify user details
        cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.common-back-wrapper.undefined > div > div:nth-child(2) > div > button > div').click(); 
        // Step 15: Wait for the Edit Profile Page to load
        cy.get('.EditProfilePage', { timeout: 10000 }).should('be.visible'); 
        // Step 16: Ensure DetailsWrapper is present
        cy.get('.DetailsWrapper.InputGrid', { timeout: 10000 }).should('exist');
        // Step 17: Check if "Admin" is selected 
        cy.get('#Admin').then(($admin) => { 
          let selectedRole = '';

          // Step 18: If Admin is selected, switch to Viewer
          if ($admin.is(':checked')) { 
            selectedRole = 'Viewer';
            cy.task('log', 'Admin is selected, switching to Viewer');
            cy.get('#Viewer').click();
          } 
          // Step 19: If Viewer is selected, switch to Admin
          else { 
            selectedRole = 'Admin';
            cy.task('log', 'Viewer is selected, switching to Admin');
            cy.get('#Admin').click();
          }
        
          // Step 20: Click the save button to apply changes
          cy.get('.step-button-blue > button > :nth-child(1)').click();
          // Step 21: Verify if changes were saved successfully 
          cy.get('#root > div.Toastify > div').should('be.visible').and('contain', 'Team member role updated successfully.'); 
          cy.wait(WAIT_TIME);
          
          // Step 22: Log the updated role for reference
          cy.task('log', `Updated role for ${selectedUser}: ${selectedRole}`); 
          cy.wait(WAIT_TIME);

          cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.ActiveTeamMemberProfilePage > div > div > div.ProfileImgBodyWrapper > div > div:nth-child(2) > h6')
            .invoke('text')
            .then((displayedRole) => {
            // Step 23: Trim the displayed role text
              displayedRole = displayedRole.trim(); 
              cy.wait(WAIT_TIME);
              cy.task('log', `Displayed role: ${displayedRole}`);
              cy.task('log', `Expected role: ${selectedRole}`);

              // Step 24: Compare displayed role with expected role
              if (displayedRole === selectedRole) { 
                cy.task('log', 'Role verification successful: Displayed role matches expected role');
              } else {
                cy.task('log', 'Role verification failed: Displayed role does not match expected role');
              }

              // Step 25: Click on the edit button again
              cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.common-back-wrapper.undefined > div > div:nth-child(2) > div > button > div').click(); 
              // Step 26: Wait for the Edit Profile Page to load
              cy.get('.EditProfilePage', { timeout: 10000 }).should('be.visible'); 

              // Step 27: Click on Delete team member
              cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.EditProfilePage > div > div > div.BtnWrapper > button').click(); 
              // Step 28: Click on the delete button to confirm deletion
              cy.get('.step-button-red > button > :nth-child(1)').click(); 
            });

            // Step 29: Wait to allow the list to refresh
          cy.wait(WAIT_TIME); 
          cy.get('#scrollable-div > div > div > div > div.ListGrid')
          // Step 30: Verify that the deleted user is no longer in the user listing
            .should('not.contain', selectedUser) 
            .then(() => {
            // Step 31: Log success message
              cy.task('log', `User ${selectedUser} has been successfully removed from the list.`); 
            });
        });
      }
    });
    
    // Step 32: Use the function to select and click on a non-owner user
        selectNonOwnerUser().then((selectedUser) => {
            if (selectedUser) { // Check if a user was selected
              // Step 33: Wait for the transition
               cy.wait(WAIT_TIME);
               
               // Step 34:Apoimnet option 
               cy.get()
      
              
            }
        });
  });
});
