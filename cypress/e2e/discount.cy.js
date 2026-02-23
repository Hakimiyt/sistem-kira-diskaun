describe('Ujian Sistem Kiraan Diskaun', () => {
  it('Mengira jumlah selepas diskaun dengan betul', () => {
    cy.visit('http://127.0.0.1:5500/index.html') 
    cy.get('#price').type('100')
    cy.get('#discount').type('10')
    cy.get('#count').click()
    cy.get('#result').should('contain', 'Harga Akhir: RM90.00')
  })
})