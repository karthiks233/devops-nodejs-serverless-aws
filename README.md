# devops-nodejs-serverless-aws

A production-grade DevOps pipeline that containerizes a Node.js service and deploys it to **AWS ECS Fargate** using infrastructure-as-code and automated CI/CD.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     GitHub Actions                       │
│  push to main → build & push Docker image to ECR        │
│              → Terraform apply → ECS rolling deploy      │
└─────────────────────────────────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
       AWS ECR        Terraform       Ansible
   (Container        (VPC, ECS,    (Config mgmt,
    Registry)       Cluster, ALB)   EC2 roles)
          │
          ▼
     AWS ECS Fargate
     (Node.js container, port 3000)
     inside VPC with public subnets (us-east-1a/b)
```

## Tech Stack

| Layer | Tool |
|---|---|
| Application | Node.js 20 (Express) |
| Containerization | Docker |
| Infrastructure | Terraform (HCL) |
| Configuration Mgmt | Ansible |
| CI/CD | GitHub Actions |
| Registry | AWS ECR |
| Compute | AWS ECS Fargate |
| Networking | AWS VPC, Subnets, Internet Gateway |

## Repository Structure

```
.
├── NodeService/          # Node.js Express application
│   ├── app.js
│   └── package.json
├── terraform/            # Infrastructure as Code
│   ├── main.tf           # VPC, ECS cluster, ECR, ALB, security groups
│   ├── variables.tf
│   ├── output.tf
│   └── providers.tf
├── ansible/              # Configuration management
│   ├── playbook.yml
│   ├── inventory.ini
│   └── roles/
├── Dockerfile            # Container image definition
└── .github/
    └── workflows/
        └── deploy.yaml   # CI/CD pipeline
```

## Prerequisites

- [Terraform](https://developer.hashicorp.com/terraform/install) >= 1.0
- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html) configured with appropriate IAM permissions
- [Docker](https://docs.docker.com/get-docker/)
- [Ansible](https://docs.ansible.com/ansible/latest/installation_guide/index.html) >= 2.12
- Node.js 20+

## Setup

### 1. Configure environment variables

```bash
cp .env.example .env
# Fill in your AWS credentials and region
```

Required variables:

| Variable | Description |
|---|---|
| `AWS_REGION` | Target AWS region (e.g. `us-east-1`) |
| `AWS_ACCOUNT_ID` | Your 12-digit AWS account ID |
| `ECR_REPOSITORY` | Name for the ECR repository |

### 2. Provision infrastructure

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

### 3. Run CI/CD pipeline

Push to `main` to trigger the GitHub Actions workflow, which will:
1. Build and tag the Docker image
2. Authenticate with ECR and push the image
3. Apply Terraform changes
4. Trigger an ECS rolling deployment

### 4. Run Ansible playbook (optional)

```bash
cd ansible
ansible-playbook -i inventory.ini playbook.yml
```

## Local Development

```bash
cd NodeService
npm install
npm start
# App runs on http://localhost:3000
```

## CI/CD Flow

```
git push → GitHub Actions triggers
  → docker build & push to ECR
  → terraform apply (infra diff only)
  → ECS service updated with new image digest
  → Rolling deploy with zero downtime
```

## Reference

Built following the [roadmap.sh Dockerized Service Deployment](https://roadmap.sh/projects/dockerized-service-deployment) project spec.
