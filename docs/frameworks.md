# Correspondance avec les référentiels

| Contrôle mis en œuvre | CIS AWS 3.0 | NIST CSF 2.0 | Well-Architected (Sécurité) |
|---|---|---|---|
| OIDC GitHub, aucune clé d'accès longue durée | 1.12-1.14 | PR.AA-01/05 | SEC02 Identités |
| Rôles séparés plan (RO) / deploy (environnement protégé) | 1.16 | PR.AA-05 | SEC03 Permissions |
| Rôle de tâche ECS sans permission | 1.16 | PR.AA-05 | SEC03 |
| KMS avec rotation (ECR, logs, secrets, SNS) | 3.6 | PR.DS-01 | SEC08 Données au repos |
| Secret applicatif dans Secrets Manager | — | PR.DS-01 | SEC08 |
| Buckets : Block Public Access, TLS obligatoire | 2.1.1, 2.1.4 | PR.DS-02 | SEC08/09 |
| Sous-réseaux privés pour le calcul, SG en chaîne | 5.x | PR.IR-01 | SEC05 Réseau |
| WAF + rate limiting | — | PR.IR-01, DE.CM-01 | SEC05/06 |
| VPC Flow Logs, logs ALB | 3.7 | DE.CM-01 | SEC04 Détection |
| GuardDuty → alertes | 4.x | DE.AE-02, RS.MA-01 | SEC04/10 |
| Security Hub FSBP | 4.16 | ID.RA-01, GV.OV | SEC01 |
| Image distroless non-root, FS en lecture seule, capabilities supprimées | — | PR.PS-01 | SEC06 Calcul |
| Scans SAST / SCA / secrets / IaC / image en CI | — | ID.RA-01, PR.PS-06 | SEC11 AppSec |
| ECR tags immuables + scan à l'envoi | — | PR.PS-02 | SEC06 |
