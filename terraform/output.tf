output "ecr_repository_url" {
  description = "ECR repository URL for docker push"
  value       = aws_ecr_repository.nodejs_repo.repository_url
}

output "ecs_cluster_name" {
  description = "ECS cluster name"
  value       = aws_ecs_cluster.main.name
}

output "ecs_service_name" {
  description = "ECS service name"
  value       = aws_ecs_service.main.name
}

output "app_url" {
  description = "Access the app via the ECS task public IP on port 3000"
  value       = "Check GitHub Actions summary or: aws ecs list-tasks + aws ecs describe-tasks + aws ec2 describe-network-interfaces"
}

output "github_actions_role_arn" {
  description = "IAM Role ARN for GitHub Actions OIDC — add this as AWS_ROLE_ARN secret in GitHub"
  value       = aws_iam_role.github_actions_role.arn
}
