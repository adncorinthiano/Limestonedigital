describe('API placeholder', () => {
  it('returns an existing post', () => {
    cy.request('https://jsonplaceholder.typicode.com/posts/1').should(
      (response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('id', 1);
      },
    );
  });
});

