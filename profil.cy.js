describe('Ujian Sistem Profil Pelajar', () => {

    it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {

        cy.visit('index.html');

        cy.get('#nama')
          .type('Hukashini');

        cy.get('#program')
          .select('Perisian');

        cy.get('#email')
          .type('hukashini@gmail.com');

        cy.contains('Papar Maklumat')
          .click();

        cy.get('#output')
          .should('contain', 'Hukashini');

        cy.get('#output')
          .should('contain', 'Perisian');

        cy.get('#output')
          .should('contain', 'hukashini@gmail.com');

    });

});