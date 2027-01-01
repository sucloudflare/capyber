# Security agent database rollout

The security-agent endpoints use the `SecurityDevice` and
`SecurityAgentEvent` Prisma models. The build now runs `prisma generate` before
TypeScript compilation so the generated client always matches the schema.

Before enabling the endpoints in a deployed environment, apply the schema with
the normal database workflow:

```bash
bun run db:push
```

For production, create and review a versioned Prisma migration before applying
the schema to the production database. Do not use `db:push:force` in production.
Existing deployments that do not have these tables must remain on the previous
application version until the schema has been applied.
