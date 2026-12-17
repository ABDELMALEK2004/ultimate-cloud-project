output "app_url" { value = "http://${aws_lb.this.dns_name}" }
output "ecr_repository_url" { value = aws_ecr_repository.app.repository_url }
output "ecs_cluster" { value = aws_ecs_cluster.this.name }
output "ecs_service" { value = aws_ecs_service.app.name }
output "api_token_secret_arn" { value = aws_secretsmanager_secret.api_token.arn }
