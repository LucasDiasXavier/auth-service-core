describe('Formulário de Registro', () => {

  beforeEach(() => {
    cy.visit('/register.html')
  })

  it('preenche as 3 etapas e cadastra com sucesso', () => {

    cy.get('#fullname').type('Maria Silva')
    cy.get('#birthdate').type('2000-05-15')
    cy.contains('button', 'Próximo').click()

    cy.get('#phone').type('(11) 91234-5678')
    cy.get('#address').type('Rua das Flores, 123, Centro')
    cy.contains('button', 'Próximo').click()

    cy.get('#email').type('maria@email.com')
    cy.get('#password').type('Senha@123')

    cy.get('#btn-submit').click()

    cy.get('.swal2-popup').should('be.visible')
    cy.get('.swal2-title, .swal2-html-container').should('contain', 'sucesso')
  })

  it('exibe erro se tentar avançar da etapa 1 sem preencher', () => {
    cy.contains('button', 'Próximo').click()

    cy.get('#fullname-error').should('be.visible')
    cy.get('#birthdate-error').should('be.visible')
  })

  it('exibe erro se tentar avançar da etapa 2 sem preencher', () => {
   
    cy.get('#fullname').type('Maria Silva')
    cy.get('#birthdate').type('2000-05-15')
    cy.contains('button', 'Próximo').click()

    cy.contains('button', 'Próximo').click()

    cy.get('#phone-error').should('be.visible')
    cy.get('#address-error').should('be.visible')
  })

  it('volta para a etapa anterior ao clicar em Voltar', () => {
    cy.get('#fullname').type('Maria Silva')
    cy.get('#birthdate').type('2000-05-15')
    cy.contains('button', 'Próximo').click()

    cy.contains('button', 'Voltar').click()

    cy.get('.step-indicator').first().should('have.class', 'active')
  })

  it('alterna visibilidade da senha', () => {

    cy.get('#fullname').type('Maria Silva')
    cy.get('#birthdate').type('2000-05-15')
    cy.contains('button', 'Próximo').click()

    cy.get('#phone').type('(11) 91234-5678')
    cy.get('#address').type('Rua das Flores, 123, Centro')
    cy.contains('button', 'Próximo').click()

    cy.get('#password').should('have.attr', 'type', 'password')

    cy.get('#toggle-password').click()

    cy.get('#password').should('have.attr', 'type', 'text')
  })

})