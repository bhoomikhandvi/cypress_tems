import { TM_URL, 
        VALID_CREDENTIALS, 
        EMAIL, 
        PASSWORD, 
        WAIT_TIME,  
        generateRandomEmail, 
        generateRandomFirstName, 
        generateRandomLastName,
        testRevenueSplit, 
        firstField, 
        secondField, 
        testCases
       
} from '../support/constants';


describe('Login and Email Invitation Test', () => {
 
  it('should log in, navigate to the dashboard, and handle email invitations correctly', () => {
    // Set viewport size for this specific test
    cy.viewport(1280, 800); // Change this to match your screen's resolution if necessary
    
    
    // 1: Visit the login page
    cy.visit(TM_URL);

    // 2: Log in with valid credentials
    cy.get(EMAIL).type(VALID_CREDENTIALS.email, { force: true }); // Enter email
    cy.get(PASSWORD).type(VALID_CREDENTIALS.password, { force: true }); // Enter password
    cy.get('#root > div.mainLoginPages > div > div > form > div.submitBtn > div > button')
    .click(); // Click the login button

    // 3: Wait for login to complete and verify dashboard access
    cy.wait(WAIT_TIME);
    cy.url().should('include', '/business-dashboard'); // Verify the dashboard URL
    cy.wait(WAIT_TIME);

    // 4: Navigate to "Invite via Email" page
    cy.get(':nth-child(10) > [data-testid="ps-menu-button-test-id"] > .ps-menu-label > :nth-child(1) > .d-flex')
    .click(); // Click the menu option
    cy.wait(WAIT_TIME);

    // 5: Verify correct page
    cy.url().should('include', '/invite-via-email'); // Ensure we're on the right page
    cy.wait(WAIT_TIME);

    // 6: Open "Invite User" modal
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
    .click(); // Click the invite user button
    cy.wait(WAIT_TIME);

    // 7: Define common selectors for elements used in the test
    const emailInput = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.paddingTop45 > div.emailVerificationBody > div.inputgroup > div.InputWrapper.InputWrapper--width > div > input[type=text]';
    const errorMessage = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.paddingTop45 > div.emailVerificationBody > div.inputgroup > div.InputWrapper.InputWrapper--width > div.error';
    const clearInput = '#root > div.MainSprint5Pages.null-sidebar > div > div > div.widthSet684.paddingTop45 > div.emailVerificationBody > div.inputgroup > div.InputWrapper.InputWrapper--width > div > input[type=text]';
    const allowTreatmentToggle = '.slider-black';
    const continueButton = '.step-button-blue > button > :nth-child(1)';

   // 8: Test email validation for invalid email inputs
    ['ffgffg', '1111111111', '##@#@@#@#@#@#'].forEach((invalidEmail) => {
    cy.get(emailInput)
    .clear() // Make sure the input is empty before typing
    .type(invalidEmail);

    // Optionally wait for the error message to appear if needed
    cy.get(errorMessage, { timeout: 5000 })
    .should('be.visible')
    .and('contain', 'Invalid email address');

    // Use .clear() if you want to clear the email input
    cy.get(emailInput).clear();
    });

    // 9: Validate existing user messages
    const invalidEmails = [
      { email: 'bhoomi@yopmail.com', message: 'The invitation will not send again to the same team member' },
      { email: 'bhoomiqa@yopmail.com', message: 'This user is already part of your business!' },
      { email: 'soni@yopmail.com', message: 'The invitation will not be sent to your own account!' },
    ];
    
    invalidEmails.forEach(({ email, message }) => {
      // Clear the input field before typing
      cy.get(emailInput).clear().type(email);
      
      // Wait for the error message to appear (adjust the timeout if needed)
      cy.get(errorMessage, { timeout: 5000 })
        .should('be.visible')
        .and('contain', message);
      
      // Clear the input using .clear() to prepare for the next email
      cy.get(emailInput).clear();
    
      // Wait a moment to ensure the UI is ready for the next iteration
      cy.wait(WAIT_TIME);
    });

    // 10: Generate random email, first name, and last name for new user invite
    const randomEmail = generateRandomEmail();
    const randomFirstName = generateRandomFirstName();
    const randomLastName = generateRandomLastName();

    // 11: Enter generated details in invite form
    cy.get(emailInput).type(randomEmail); // Enter email
    cy.get(':nth-child(2) > div > .form-control').type(randomFirstName); // Enter first name
    cy.get(':nth-child(3) > div > .form-control').type(randomLastName); // Enter last name
    cy.wait(WAIT_TIME);

    // 12: Click "Invite" button
    cy.get('.step-button-blue > button > :nth-child(1)').click();

    // 13: Select "Admin" role for the user
    cy.get('#Admin').click();
    cy.wait(WAIT_TIME);

    // 14: Click "Invite Team Member" button
    cy.get('.step-button-blue > button > :nth-child(1)').click();

    
    // 15: Randomly toggle "Allow Treatment" option
    const shouldAllowTreatment = Math.random() < 0.5;
    if (shouldAllowTreatment) {
      cy.get(allowTreatmentToggle).click(); // Toggle the setting
    }

    // 16: Click "Continue" button
    cy.get(continueButton).click();

    // 17: Call function for revenue split testing
    testRevenueSplit(firstField, secondField, testCases);

    // 18: Click "Continue" button after revenue split test
    cy.get('.step-button-blue > button > :nth-child(1)').click();

    // 19: Check success message for inviting a user
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.main-body > div.thankyou-body', { timeout: 10000 })
    .should('exist')
    .should('contain', 'Thank you');

    // 20: Click on "X" icon to redirect to the dashboard
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.closeIcon > svg').click();

    // 21: Verify dashboard access after redirect
    cy.wait(WAIT_TIME);
    cy.url().should('include', '/business-dashboard');

    // 22: Navigate to "Invite via Email" page
    cy.get('li.ps-menuitem-root:nth-child(10) > a:nth-child(1) > span:nth-child(1) > div:nth-child(1) > div:nth-child(1) > span:nth-child(2)')
      .click(); // Clicks on the menu item for inviting via email
    cy.wait(WAIT_TIME); // Waits for the page to load

    // 23: Verify correct page by checking the URL
    cy.url().should('include', '/invite-via-email');
    cy.wait(WAIT_TIME); // Wait to ensure page has loaded

    // 24: Open "Invite User" modal by clicking the invite button
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div.InviteEmailMainContainer.widthSet684.padding-without-nav > div.AddMemberWrapper > div > p')
      .click();
    cy.wait(WAIT_TIME); // Wait for modal to open

    // 25: Generate random user details
    const viewerEmail = generateRandomEmail();
    const viewerFirstName = generateRandomFirstName();
    const viewerLastName = generateRandomLastName();

    // 26: Enter email
    cy.get(emailInput).type(viewerEmail);
    // 27: Enter first name
    cy.get(':nth-child(2) > div > .form-control').type(viewerFirstName);
    // 28: Enter last name
    cy.get(':nth-child(3) > div > .form-control').type(viewerLastName);

    // 29: Send invitation by clicking the button
    cy.get('.step-button-blue > button > :nth-child(1)')
      .click();
    cy.wait(WAIT_TIME); // Wait for response

    // 30: Select "Viewer" role
    cy.get('#Viewer').click();
    cy.wait(WAIT_TIME); // Wait to ensure role selection is registered

    // 31: Click invite team member button
    cy.get('.step-button-blue > button > :nth-child(1)')
      .click();

    // 32: Randomly toggle "Allow Treatment" checkbox
    const AllowTreatmentNew = Math.random() < 0.5;
    if (AllowTreatmentNew) {
      cy.get(allowTreatmentToggle).click(); // Click the checkbox if random value is true
    }

    // 33: Click "Continue" button
    cy.get(continueButton).click();

    // 34: Function call to test revenue split logic
    testRevenueSplit(firstField, secondField, testCases);

    // 35: Click on "Continue" button to proceed
    cy.get('.step-button-blue > button > :nth-child(1)')
      .click();
    cy.wait(WAIT_TIME);

    //** Check if All location is click then All location check box get selected**

    // 36: Ensure the "Select All Locations" button is visible and click it
    cy.get('#allTreatement')
      .should('be.visible')
      .click();

    // 37: Verify all checkboxes inside the scrollable div are checked
    cy.get('#scrollable-div input[type="checkbox"]').each((checkbox) => {
      cy.wrap(checkbox).then(($el) => {
        console.log('Checkbox checked state:', $el.prop('checked')); // Log checkbox state
      });
    });

    // 38: Uncheck all locations by clicking "Select All" again
    cy.get('#allTreatement')
      .should('be.visible')
      .click();
    cy.wait(WAIT_TIME);

    //**Check if all locason is chake then all location chake box is selected **

    // 39: Select all individual location checkboxes
    cy.get('#scrollable-div input[type="checkbox"]').check({ force: true });
    cy.wait(WAIT_TIME);

    // 40: Verify that all individual checkboxes are checked
    cy.get('#scrollable-div input[type="checkbox"]').each((checkbox) => {
      cy.wrap(checkbox).should('be.checked');
    });

    // 41: Verify that "Select All" checkbox is also checked
    cy.get('#allTreatement')
      .should('be.checked');
    cy.wait(WAIT_TIME);

    // 42: Debugging - Log the "Select All" checkbox state
    cy.get('#allTreatement')
      .invoke('prop', 'checked')
      .then((isChecked) => {
        console.log('Is Select All Checkbox Checked?', isChecked);
      });

    // 43: Uncheck all locations again
    cy.get('#allTreatement')
      .should('be.visible')
      .click();
    // Check if all location is selected and any location is deselected then all location cake box is deselected//
    cy.get('#scrollable-div > div > div > div:nth-child(1) > div.CheckBox > div > label')
      .should('be.visible')
      .click();
     
     
    // 44: Deselect a single location checkbox
    cy.get('#scrollable-div input[type="checkbox"]').first().uncheck({ force: true });
    cy.wait(WAIT_TIME);

    // 45: Verify that the "Select All" checkbox is now deselected
    cy.get('#allTreatement')
      .should('not.be.checked');

    // 46: Debugging - Log the "Select All" checkbox state after deselecting one location
    cy.get('#allTreatement')
      .invoke('prop', 'checked')
      .then((isChecked) => {
        console.log('Is Select All Checkbox Checked after deselecting one location?', isChecked);
      })

    // 47: Get all checkboxes inside #scrollable-div
    cy.get('#scrollable-div input[type="checkbox"]').then(($checkboxes) => {
      const totalCheckboxes = $checkboxes.length;
      if (totalCheckboxes === 0) {
        return cy.log('No locations available'); // If no checkboxes exist, log and exit
      }

      // 48: Randomly determine number of checkboxes to select
      const numToSelect = Math.floor(Math.random() * totalCheckboxes) + 1;
      // 49: Randomly select checkboxes
      const checkboxesToCheck = Cypress._.sampleSize($checkboxes.toArray(), numToSelect);
      // 50: Check the selected checkboxes
      checkboxesToCheck.forEach((checkbox) => {
        cy.wrap(checkbox).check({ force: true });
      });
      // 51: Verify selected checkboxes are checked
      cy.wrap(checkboxesToCheck).each(($checkbox) => {
        cy.wrap($checkbox).should('be.checked');
      });
    });

    // 52: Click on "Continue" button to proceed
    cy.get('.step-button-blue > button > :nth-child(1)')
      .click();

    // 53: Verify the success message for inviting a user
    cy.get('#root > div.MainSprint5Pages.null-sidebar > div > div > div > div.main-body > div.thankyou-body', { timeout: 10000 })
      .should('exist')
      .should('contain', 'Thank you');

    });
  });
