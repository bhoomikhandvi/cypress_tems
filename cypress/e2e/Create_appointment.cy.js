import { staging_3, 
    CREDENTIALS_LIVE, 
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
    cy.visit(staging_3);

    // 2: Log in with valid credentials
    cy.get(EMAIL).type(CREDENTIALS_LIVE.email, { force: true }); // Enter email
    cy.get(PASSWORD).type(CREDENTIALS_LIVE.password, { force: true }); // Enter password
    cy.get('#loginForm > .text-center > .btn')
    .click(); // Click the login button

    // 3: Wait for login to complete and verify dashboard access
    cy.wait(WAIT_TIME);
    cy.url().should('include', '/business-dashboard'); // Verify the dashboard URL
    cy.wait(WAIT_TIME);

    // 4:create appointment from + icon
    cy.get('#plus-button').click();
    
  });
});