// Recovery when an admin loses the password or the authenticator: new password, second factor removed.
// Usage: pnpm admin:reset <email>. The next login enrols a new authenticator.
import { randomBytes } from 'node:crypto'
import { localStack } from './local-stack.mjs'

const email = process.argv[2]?.trim().toLowerCase()
if (!email) throw new Error('Give the admin email: pnpm admin:reset <email>')
const { admin } = localStack()

const check = ({ data, error }, step) => {
  if (error) throw new Error(`Could not ${step}: ${error.message}`)
  return data
}

// Only listed admins, so this cannot take over any other account.
const listed = check(await admin.from('admin_users').select('user_id'), 'read the admin list')
let user
for (const { user_id } of listed) {
  const found = check(await admin.auth.admin.getUserById(user_id), 'read an admin').user
  if (found.email === email) user = found
}
if (!user) throw new Error(`${email} is not an admin.`)

const password = randomBytes(18).toString('base64url')
// Password first: if a later step fails, whoever had the old one is already locked out.
check(await admin.auth.admin.updateUserById(user.id, { password }), 'change the password')
for (const factor of user.factors ?? []) {
  check(await admin.auth.admin.mfa.deleteFactor({ id: factor.id, userId: user.id }), 'remove the second factor')
}
const logged = await admin.from('audit_log').insert({ actor_id: user.id, action: 'access_reset' })

console.log(`Correo:               ${email}\nContraseña nueva:     ${password}\nAl entrar se pedirá registrar de nuevo la app de autenticación.`)
if (logged.error) throw new Error(`Access was reset, but it could not be written to the audit log: ${logged.error.message}`)
