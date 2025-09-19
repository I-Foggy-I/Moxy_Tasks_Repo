  describe("Login test", () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  // each test case validates either expected error message for various invalid login attempts, or expected url after successful login

  it('No Password', () => {

    // Check login without password
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Epic sadface: Password is required')
  })

  it('No Name', () => {

    // Check login without name
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Epic sadface: Username is required')
  })

  it('Wrong Combo', () => {

    // Incorrect password
    cy.get('[data-test="username"]').type('error_user')
    cy.get('[data-test="password"]').type('secret_saucery')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Epic sadface: Username and password do not match any user in this service')
  })

    it('Correct Combo', () => {

    // Finally correct credentials
    cy.get('[data-test="username"]').type('problem_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory.html')
    
    })
})
