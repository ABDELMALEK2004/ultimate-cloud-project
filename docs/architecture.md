# Architecture

```mermaid
flowchart TB
  Dev[Développeur] -->|push / PR| GH[GitHub]
  GH -->|OIDC, sans clé| GHA[GitHub Actions]
  GHA -->|plan / apply| TF[(État Terraform<br/>S3 + DynamoDB)]
  GHA -->|push image| ECR[(ECR<br/>immutable, scan, KMS)]

  User((Utilisateur)) --> WAF[AWS WAF] --> ALB

  subgraph VPC["VPC 10.20.0.0/16 — 2 AZ"]
    subgraph Pub[Sous-réseaux publics]
      ALB[Application Load Balancer]
      NAT[NAT Gateway]
    end
    subgraph Priv[Sous-réseaux privés]
      T1[Tâche Fargate AZ-a]
      T2[Tâche Fargate AZ-b]
    end
    ALB --> T1 & T2
    T1 & T2 --> NAT
  end

  ECR -.-> T1 & T2
  SM[Secrets Manager<br/>KMS] -.API_TOKEN.-> T1 & T2
  T1 & T2 --> CW[CloudWatch Logs / Container Insights]
  ALB --> S3L[(S3 logs)]
  VPC -->|Flow Logs| S3L
  GD[GuardDuty] --> EB{EventBridge} --> SNS[SNS] --> Mail((Alertes))
  CW -->|alarmes 5xx / unhealthy| SNS
  SH[Security Hub FSBP]
```
