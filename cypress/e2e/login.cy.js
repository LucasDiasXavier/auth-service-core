describe('BRITO.AUTHENTICATION | Login', () => {

  beforeEach(() => {
    cy.visit('/login.html');
  });

  it('deve realizar login com sucesso e exibir feedback', () => {
    cy.get('#email').type('teste@brito.com');
    cy.get('#password').type('Senha123!');
    cy.get('button[type="submit"]').click();

    cy.get('.swal2-container').should('be.visible');
  });

  it('deve validar erro em campos vazios', () => {
    cy.get('button[type="submit"]').click();
    
    cy.get('.error-message').should('be.visible').and('contain', 'Campo obrigatório.');
  });
});