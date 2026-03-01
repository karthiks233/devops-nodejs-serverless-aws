variable "region" {
  description = "AWS region to deploy resources"
  type        = string
  default     = "us-east-1"
}

variable "github_repo" {
  description = "GitHub repo in format 'owner/repo-name' for OIDC trust"
  type        = string
  default     = "karthiks233/devops-nodejs-serverless-aws"
}
