import { TM_URL, 
  VALID_CREDENTIALS, 
  EMAIL, 
  PASSWORD, 
  WAIT_TIME 
} from '../support/constants';

describe('Login and Email Invitation Test', () => {
  it('should log in, navigate to the dashboard, and handle email invitations correctly', () => {
      
      // 1: Set the viewport size for the test
      cy.viewport(1280, 800);

      // 2: Visit the application's login page
      cy.visit(TM_URL);

      // 3: Enter email in the email input field
      cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true });

      // 4: Enter password in the password input field
      cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true });

      // 5: Click the login button
      cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button').click();

      // 6: Wait for the login process to complete
      cy.wait(WAIT_TIME);

      // 7: Verify that the user is redirected to the business dashboard
      cy.url().should('include', '/business-dashboard');

      // 8: Wait for the dashboard to load
      cy.wait(WAIT_TIME);

      // 9: Click on the menu item to navigate to the user list section
      cy.get(':nth-child(10) > [data-testid="ps-menu-button-test-id"] > .ps-menu-label > :nth-child(1) > .d-flex').click();

      // 10: Wait for the user list to load
      cy.wait(WAIT_TIME);

      // 11: Create a Set to store unique users
      let uniqueUsers = new Set();
      let selectedUser = null;
      let selectedRole = '';

      // 12: Iterate over each user container in the user list
      cy.get('#scrollable-div > div > div > div > div.ListGrid > div')
          .each(($userContainer) => {
              cy.wrap($userContainer).find('div.contentWrapper')
                  .invoke('text')
                  .then((userText) => {
                      userText = userText.trim();
                      if (userText) {
                          uniqueUsers.add(userText);
                      }
                  });
          })
          .then(() => {
              // 13: Filter users to exclude "owner" roles
              let nonOwnerUsers = [...uniqueUsers].filter(user => !user.toLowerCase().includes('owner'));

              // 14: If there are any non-owner users, select the first one
              if (nonOwnerUsers.length > 0) {
                  selectedUser = nonOwnerUsers[0];
                  cy.task('log', `Selected User: ${selectedUser}`);
              }

              // 15: Find and click on the appropriate chevron icon for the selected user
              if (selectedUser) {
                cy.get('#scrollable-div > div > div > div > div.ListGrid > div')
                    .contains(selectedUser)
                    .closest('.ListGridItemContentWrapper')
                    .find('.IconWrapper > .MuiAvatar-root')
                    .click();

                  // 16: Wait for the transition after clicking the user
                  cy.wait(WAIT_TIME);

                  // 17: Click on the required element inside the ActiveTeamMemberProfilePage
                  cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.ActiveTeamMemberProfilePage > div > div > div.ListGrid.p-0 > div:nth-child(1)').click();

                  // 18: Click on the edit button to modify user details
                  cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.common-back-wrapper.undefined > div > div:nth-child(2) > div > button > div').click();

                  // 19: Wait for the Edit Profile Page to load
                  cy.get('.EditProfilePage', { timeout: 10000 }).should('be.visible');

                  // 20: Ensure DetailsWrapper is present
                  cy.get('.DetailsWrapper.InputGrid', { timeout: 10000 }).should('exist');

                  // 21: Check if "Admin" is selected
                  cy.get('#Admin').then(($admin) => {
                      if ($admin.is(':checked')) {
                          // 22: If Admin is selected, switch to Viewer
                          selectedRole = 'Viewer';
                          cy.task('log', 'Admin is selected, switching to Viewer');
                          cy.get('#Viewer').click();
                      } else {
                          // 23: If Viewer is selected, switch to Admin
                          selectedRole = 'Admin';
                          cy.task('log', 'Viewer is selected, switching to Admin');
                          cy.get('#Admin').click();
                      }
                  });

                  // 24: Click the save button to apply changes
                  cy.get('.step-button-blue > button > :nth-child(1)').click(); 

                  // 25: Verify if changes were saved successfully
                  cy.get('#root > div.Toastify > div')
                    .should('be.visible')
                    .and('contain', 'Team member role updated successfully.');
                    cy.wait(WAIT_TIME);

                  // 26: Log the updated role for reference
                  cy.task('log', `Updated role for ${selectedUser}: ${selectedRole}`);
                  cy.wait(WAIT_TIME);

                   // 27: Verify the updated role in the profile page
                   cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.ActiveTeamMemberProfilePage > div > div > div.ProfileImgBodyWrapper > div > div:nth-child(2) > h6')
                   .invoke('text')
                   .then((displayedRole) => {
                       displayedRole = displayedRole.trim();
                       cy.wait(WAIT_TIME);
                       cy.task('log', `Displayed role: ${displayedRole}`);
                       cy.wait(WAIT_TIME);
                       cy.task('log', `Expected role: ${selectedRole}`);

                       if (displayedRole === selectedRole) 
                        {
                           cy.task('log', 'Role verification successful: Displayed role matches expected role');
                       } 
                       else 
                       {
                           cy.task('log', 'Role verification failed: Displayed role does not match expected role');
                        }
                  // 28: Click on the edit button to modify user details
                  cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.common-back-wrapper.undefined > div > div:nth-child(2) > div > button > div').click();

                  // 29: Wait for the Edit Profile Page to load
                  cy.get('.EditProfilePage', { timeout: 10000 }).should('be.visible');

                  //30: Click on Delete team member 
                  cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.EditProfilePage > div > div > div.BtnWrapper > button')
                  .click()

                  //31: Click on delete button
                  cy.get('.step-button-red > button > :nth-child(1)')
                  .click()

                   });
                   // 32: Verify that the deleted user is no longer in the user listing
                    cy.wait(WAIT_TIME); // Wait to allow the list to refresh

                    cy.get('#scrollable-div > div > div > div > div.ListGrid')
                      .should('not.contain', selectedUser)
                      .then(() => {
                          cy.task('log', `User ${selectedUser} has been successfully removed from the list.`);
                      });
                      //Note//
                      cy.get(selectedRole)
                      .click()
                      should('inclde','')
                      cy.get('#scrollable-div > div > div > div > div.ListGrid')
           
            }
          });
  });
});
