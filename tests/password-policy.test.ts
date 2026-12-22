import { describe, expect, test } from 'bun:test'
import { checkPassword, passwordRequirements, suggestPassword } from '../src/lib/password-policy'

describe('password policy', () => {
  test('accepts a strong password', () => {
    expect(checkPassword('Nuvem-Segura-2026!').ok).toBe(true)
  })

  test('rejects missing classes and obvious sequences', () => {
    const result = checkPassword('123456789012')
    expect(result.ok).toBe(false)
    expect(result.issues).toContain('Uma letra maiúscula (A–Z)')
    expect(result.issues).toContain('Uma letra minúscula (a–z)')
    expect(result.issues).toContain('Um símbolo (!@#$%…)')
    expect(result.issues).toContain('Sem sequências óbvias (1234, abcd, qwer…)')
  })

  test('keeps the interactive checklist aligned with validation', () => {
    const password = 'Nuvem-Segura-2026!'
    expect(passwordRequirements(password).every((requirement) => requirement.pass)).toBe(true)
  })

  test('generates a password accepted by the policy', () => {
    expect(checkPassword(suggestPassword()).ok).toBe(true)
  })
})
