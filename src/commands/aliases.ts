import { registerQuery } from './utils'

registerQuery('aliases', (aliases: string[]) => {
  // check the aliases array, should be an array of non-empty strings
  if (!Array.isArray(aliases)) {
    throw new Error('aliases must be an array')
  }
  for (const alias of aliases) {
    if (typeof alias !== 'string' || !alias.trim()) {
      throw new Error('each alias must be a non-empty string')
    }
  }

  return () => {
    // @ts-expect-error
    const values = cy.state('aliases')
    // console.log(values)

    return aliases.map((alias) => {
      if (alias.startsWith('@')) {
        alias = alias.slice(1)
      }

      if (!(alias in values)) {
        throw new Error(`alias ${alias} not found`)
      }
      const subjectChain = values[alias].subjectChain
      // @ts-expect-error
      const subject = cy.getSubjectFromChain(subjectChain)

      if (typeof subject === 'undefined') {
        throw new Error(
          `alias ${alias} does not have exactly one subject`,
        )
      }
      return subject
    })
  }
})
