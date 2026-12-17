# The Ultimate Cloud Project — implémentation AWS

Implémentation complète du blueprint *« The Ultimate Cloud Project Blueprint »* (CyberBrew / WJPearce, [cybernotes.tech](https://www.cybernotes.tech/p/the-ultimate-cloud-project)) : une application conteneurisée déployée sur AWS par Terraform et GitHub Actions, avec IAM sans clé (OIDC), chiffrement KMS, réseau segmenté, WAF et services de détection.

Auteur : Abdelmalek ELMANSOURI

- Correspondance bloc par bloc : [docs/blueprint.md](docs/blueprint.md)
- Architecture : [docs/architecture.md](docs/architecture.md)
- Référentiels (CIS, NIST CSF 2.0, Well-Architected) : [docs/frameworks.md](docs/frameworks.md)

## Structure
```
app/              API Node.js (Express, Helmet, rate limit) + Dockerfile distroless
infra/bootstrap/  État distant S3/DynamoDB + fournisseur OIDC + rôles plan / deploy
infra/main/       VPC, ALB, WAF, ECS Fargate, ECR, KMS, Secrets Manager, GuardDuty, Security Hub, alarmes
.github/workflows ci.yml (PR : tests, scans, plan commenté) · deploy.yml (main : build, push, apply, smoke test)
```

## Déploiement
1. **Bootstrap (local, une fois)**
   ```bash
   make bootstrap GITHUB_REPO=ABDELMALEK2004/ultimate-cloud-project
   ```
2. **Variables GitHub** (Settings → Secrets and variables → Actions → *Variables*) :
   `AWS_REGION`, `TF_STATE_BUCKET`, `TF_LOCK_TABLE`, `PLAN_ROLE_ARN`, `DEPLOY_ROLE_ARN`, `ALERT_EMAIL`
   (valeurs : `terraform -chdir=infra/bootstrap output`).
3. **Environnement** `production` (Settings → Environments) avec relecteur obligatoire.
4. `git push` sur `main` → l'application est disponible à l'URL `app_url`.
   Jeton d'API : `aws secretsmanager get-secret-value --secret-id ucp/api-token`.

## Coût
~ 60-80 USD/mois (NAT Gateway, ALB, 2 tâches Fargate, WAF). `make destroy` après démonstration.

## Licence
MIT
