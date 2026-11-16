# Database boundary

`schema.sql` is the canonical PostgreSQL schema for the catalog and estimator data platform. The local Docker service is durable and disposable; hosted production infrastructure remains provider-neutral.

Start and migrate the local database:

```bash
npm run db:up
npm run db:migrate
```

The default connection is bound to `127.0.0.1:54329`. Override it with `DATABASE_URL`. Source downloads and resumes are deliberately outside Git under `var/`.

Do not store production credentials in the repository. Production resume retention still requires encrypted private object storage and malware scanning.
