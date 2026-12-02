# Ultimate Microservices CI/CD Pipeline on AWS EKS

An end-to-end DevOps project demonstrating automated CI/CD, containerization, security scanning, Infrastructure as Code, Kubernetes deployment, GitOps, and monitoring using AWS.

## Project Overview

This project deploys a microservices-based application on Amazon EKS using an automated DevOps pipeline.

The pipeline integrates Jenkins, Docker, SonarQube, Trivy, Amazon ECR, Terraform, Helm, Argo CD, Prometheus, and Grafana.

## Architecture

```text
                 Developer
                     |
                     v
               GitHub Repository
                     |
                     v
              Jenkins CI/CD Pipeline
                     |
          +----------+-----------+
          |          |           |
          v          v           v
       Tests     SonarQube      Trivy
          |          |           |
          +----------+-----------+
                     |
                     v
               Docker Build
                     |
                     v
                Amazon ECR
                     |
                     v
              Amazon EKS Cluster
                     |
               Helm Deployment
                     |
                     v
                  Argo CD
                     |
                     v
              Microservices
                     |
                 PostgreSQL
                     |
          +----------+-----------+
          |                      |
          v                      v
      Prometheus              Grafana
```

## Technology Stack

| Category | Technologies |
|---|---|
| Source Control | Git, GitHub |
| CI/CD | Jenkins |
| Code Quality | SonarQube |
| Security Scanning | Trivy |
| Containers | Docker |
| Container Registry | Amazon ECR |
| Infrastructure as Code | Terraform |
| Cloud | AWS |
| Container Orchestration | Kubernetes, Amazon EKS |
| Package Management | Helm |
| GitOps | Argo CD |
| Monitoring | Prometheus, Grafana |
| Database | PostgreSQL |
| Automation | PowerShell |

## Microservices

The application contains five services:

- API Gateway
- Authentication Service
- Product Service
- Order Service
- Payment Service

PostgreSQL provides persistent database storage.

## CI/CD Pipeline

The Jenkins pipeline automates the following activities:

1. Checkout source code from GitHub.
2. Install dependencies and run application tests.
3. Perform code quality analysis using SonarQube.
4. Scan project dependencies and images using Trivy.
5. Build Docker images for the microservices.
6. Push images to Amazon ECR.
7. Support deployment through Helm and Argo CD.

## AWS Infrastructure

Terraform provisions the AWS infrastructure, including the Amazon EKS cluster and worker nodes.

**Deployment environment:**
- AWS Region: `ap-south-1`
- EKS Cluster: `ultimate-microservices-eks`
- Kubernetes namespace: `microservices`
- Container registry: Amazon ECR

## Kubernetes Deployment

The application is deployed on Amazon EKS.

Check cluster nodes:

```powershell
kubectl get nodes
```

Check application pods:

```powershell
kubectl get pods -n microservices
```

Check services:

```powershell
kubectl get services -n microservices
```

## Helm

Helm manages the microservices deployment.

```powershell
helm list -A
helm status microservices -n microservices
```

Chart location:

```text
helm/microservices/
```

## GitOps with Argo CD

Argo CD continuously monitors the GitHub repository and synchronizes the Kubernetes application configuration.

Check application synchronization:

```powershell
kubectl get applications -n argocd
```

Expected application health:

```text
microservices   Synced   Healthy
```

## Monitoring with Prometheus and Grafana

The project uses:

- Prometheus for metrics collection.
- Grafana for visualization and dashboards.
- Alertmanager for alert management.
- Node Exporter for host-level metrics.
- Kube State Metrics for Kubernetes resource metrics.

Check monitoring pods:

```powershell
kubectl get pods -n monitoring
```

Open Grafana using the external LoadBalancer address:

```powershell
kubectl get svc monitoring-grafana -n monitoring
```

Grafana username: `admin`

Retrieve the generated password:

```powershell
[System.Text.Encoding]::UTF8.GetString(
  [Convert]::FromBase64String(
    (kubectl get secret monitoring-grafana -n monitoring -o jsonpath="{.data.admin-password}")
  )
)
```

## Project Validation

The following deployment checks were completed:

| Validation | Result |
|---|---|
| EKS worker nodes | 3 Ready |
| Microservices pods | 6/6 Running |
| PostgreSQL | Running |
| Argo CD application | Synced and Healthy |
| Microservices Helm release | Deployed |
| Monitoring Helm release | Deployed |
| Grafana | LoadBalancer active |
| Prometheus | Running |

**Note:** Two of the three Node Exporter pods were Running at the time of validation. One remained Pending; node-level metrics from that worker may be incomplete.

## Repository Structure

```text
ultimate-microservices-cicd/
│
├── Jenkinsfile
├── README.md
├── terraform/
├── kubernetes/
├── helm/
│   └── microservices/
├── argocd/
├── monitoring/
├── security/
├── api-gateway/
├── auth-service/
├── product-service/
├── order-service/
└── payment-service/
```

The actual repository may contain additional application and configuration files.

## How to Access the Project

1. Clone the repository.
2. Configure AWS CLI and verify AWS access.
3. Review Terraform variables and infrastructure configuration.
4. Configure Jenkins credentials and required tools.
5. Run the Jenkins pipeline.
6. Deploy the application to EKS.
7. Verify the Argo CD synchronization status.
8. Access Grafana using its LoadBalancer address.

Repository:

https://github.com/Bhagyashree0603/ultimate-microservices-cicd

## Learning Outcomes

- Building an automated Jenkins CI/CD pipeline.
- Implementing static code analysis and vulnerability scanning.
- Building and publishing Docker images to Amazon ECR.
- Provisioning AWS infrastructure using Terraform.
- Deploying microservices to Amazon EKS.
- Managing Kubernetes applications using Helm.
- Implementing GitOps with Argo CD.
- Monitoring Kubernetes workloads using Prometheus and Grafana.

## Future Improvements

- Configure automated rollback strategies.
- Add comprehensive application and integration tests.
- Configure production-grade secrets management.
- Improve monitoring alerts and dashboards.
- Add autoscaling and high-availability improvements.

## Author

**Bhagyashree Manglekar**

GitHub: https://github.com/Bhagyashree0603

---

*This project was developed for practical learning and demonstration of modern DevOps and DevSecOps practices.*