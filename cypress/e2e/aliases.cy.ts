/// <reference path="../../src/commands/index.d.ts" />

// import cypress-map plugin
import '../../commands'

describe('aliases', () => {
  it('yields the aliased values', () => {
    cy.wrap('foo').as('a')
    cy.wrap('bar').as('b')
    cy.aliases(['a', 'b']).should('deep.equal', ['foo', 'bar'])
  })

  it('works with @ prefixes', () => {
    cy.wrap('foo').as('a')
    cy.wrap('bar').as('b')
    cy.aliases(['@a', '@b']).should('deep.equal', ['foo', 'bar'])
  })

  it('works with cy.then', () => {
    cy.wrap('foo').as('a')
    cy.wrap('bar').as('b')
    cy.aliases(['a', 'b']).then((values: string[]) => {
      const [a, b] = values
      expect(a, 'a').to.equal('foo')
      expect(b, 'b').to.equal('bar')
    })
  })

  it('works with cy.spread', () => {
    cy.wrap('foo').as('a')
    cy.wrap('bar').as('b')
    cy.aliases(['a', 'b']).spread((a: unknown, b: unknown) => {
      expect(a, 'a').to.equal('foo')
      expect(b, 'b').to.equal('bar')
    })
  })

  it('resolves with the last value', () => {
    cy.wrap('foo').invoke('split', '').its(1).as('letter')
    cy.wrap({
      person: {
        name: {
          first: 'John',
          last: 'Smith',
        },
      },
    })
      .its('person')
      .its('name')
      .its('last')
      .as('lastName')

    cy.aliases(['letter', 'lastName']).should('deep.equal', [
      'o',
      'Smith',
    ])
  })

  it('supports static aliases', () => {
    cy.wrap(42).as('staticAlias', { type: 'static' })
    cy.aliases(['staticAlias']).should('deep.equal', [42])
  })

  it('retries', () => {
    const person = {
      name: {
        first: 'Mary',
      },
    }
    setTimeout(() => {
      person.name.first = 'John'
    }, 1000)
    cy.wrap(person).its('name').its('first').as('firstName')
    cy.aliases(['firstName']).should('deep.equal', ['John'])
  })
})
