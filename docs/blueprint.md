# Blueprint — correspondance avec « The Ultimate Cloud Project »

Le blueprint de CyberBrew découpe le projet en 9 blocs. Voici comment chacun est implémenté ici.

| Bloc | Implémentation | Emplacement |
|---|---|---|
| Cloud Deployment Diagram | Diagramme Mermaid de l'architecture cible | `docs/architecture.md` |
| Infrastructure | Terraform : VPC, ECS Fargate, ALB, ECR, KMS, WAF, Secrets Manager | `infra/main/` |
| Infrastructure Deployment | État distant S3 + verrou DynamoDB, plan en PR, apply sur `main` avec approbation | `infra/bootstrap/`, `.github/workflows/` |
| CI/CD : code source & pipeline | Tests, Gitleaks, Semgrep, npm audit, Trivy, Checkov, tflint | `ci.yml` |
| App Deployment | Image distroless → ECR (tags immuables, scan à l'envoi) → ECS rolling + circuit breaker + autoscaling | `deploy.yml`, `app.tf` |
| IAM & Encryption | OIDC sans clé longue durée, rôles plan/deploy séparés, rôle de tâche sans droits, KMS avec rotation, secrets hors image | `bootstrap/main.tf`, `security.tf` |
| Networking | 2 AZ, sous-réseaux publics (ALB) / privés (tâches), NAT, endpoint S3, SG en chaîne ALB → app, Flow Logs | `network.tf` |
| Extra Services | WAF (règles managées + rate limit), GuardDuty, Security Hub FSBP, alarmes CloudWatch, Container Insights | `security.tf`, `monitoring.tf` |
| Frameworks | Correspondance CIS / NIST CSF 2.0 / Well-Architected | `docs/frameworks.md` |

## Pistes d'extension (pour monter en compétences)
- HTTPS : certificat ACM + listener 443, redirection 80 → 443, politique TLS `ELBSecurityPolicy-TLS13-1-2-2021-06`.
- Base de données : RDS PostgreSQL chiffré en sous-réseau isolé, identifiants dans Secrets Manager avec rotation.
- Environnements multiples (`dev`, `prod`) via workspaces ou répertoires distincts.
- Signature d'image (Cosign / AWS Signer) et vérification au déploiement.
- AWS Config + règles conformité, CloudTrail organisationnel.
