\# 🚀 Ultimate DevOps Project – End-to-End Microservices CI/CD Pipeline



<p align="center">

&#x20; <img src="https://img.shields.io/badge/Project-Ultimate%20DevOps-blue?style=for-the-badge" />

&#x20; <img src="https://img.shields.io/badge/Cloud-AWS-orange?style=for-the-badge\&logo=amazonaws" />

&#x20; <img src="https://img.shields.io/badge/CI%2FCD-Jenkins-red?style=for-the-badge\&logo=jenkins" />

&#x20; <img src="https://img.shields.io/badge/Containers-Docker-blue?style=for-the-badge\&logo=docker" />

&#x20; <img src="https://img.shields.io/badge/Orchestration-Kubernetes-326CE5?style=for-the-badge\&logo=kubernetes" />

&#x20; <img src="https://img.shields.io/badge/IaC-Terraform-7B42BC?style=for-the-badge\&logo=terraform" />

</p>



<p align="center">

&#x20; <b>Building an Automated, Secure, Scalable and Production-Oriented Microservices CI/CD Pipeline</b>

</p>



\---



\## 📌 Project Overview



This project focuses on designing and implementing an end-to-end automated DevOps CI/CD pipeline for a microservices-based application using modern DevOps tools and AWS cloud infrastructure.



The pipeline automates the complete software delivery lifecycle, including source code management, continuous integration, automated testing, code quality analysis, security scanning, Docker image creation, container registry management, infrastructure provisioning, Kubernetes deployment, GitOps-based delivery, monitoring and centralized logging.



The primary goal is to demonstrate real-world DevOps and DevSecOps practices through an automated, scalable and reliable cloud-native deployment architecture.



\## 🎯 Project Objectives



\- Build an automated CI/CD pipeline using Jenkins.

\- Develop and containerize independent microservices.

\- Implement automated application build and testing.

\- Integrate SonarQube for static code analysis.

\- Integrate Trivy for vulnerability scanning.

\- Build and publish Docker images to AWS ECR.

\- Provision AWS infrastructure using Terraform.

\- Deploy applications on Amazon EKS.

\- Manage Kubernetes resources using Helm.

\- Implement GitOps deployment using Argo CD.

\- Monitor application and infrastructure metrics using Prometheus.

\- Visualize monitoring data using Grafana.

\- Implement centralized logging and troubleshooting.

\- Follow secure DevOps practices throughout the pipeline.



\---



\# 🏗️ 1. Complete Project Architecture



The following diagram represents the overall target architecture of the Ultimate Microservices DevOps project.



```mermaid

flowchart TB

&#x20;   DEV\["Developer"]

&#x20;   GIT\["GitHub Repository"]

&#x20;   JENKINS\["Jenkins CI/CD Server"]



&#x20;   subgraph CI\["Continuous Integration"]

&#x20;       BUILD\["Application Build"]

&#x20;       TEST\["Unit and Integration Tests"]

&#x20;       SONAR\["SonarQube Analysis"]

&#x20;       TRIVY\["Trivy Security Scan"]

&#x20;       DOCKER\["Docker Image Build"]

&#x20;   end



&#x20;   ECR\["Amazon ECR Container Registry"]



&#x20;   subgraph AWS\["AWS Cloud Infrastructure - Terraform"]

&#x20;       VPC\["Amazon VPC"]

&#x20;       EKS\["Amazon EKS Cluster"]

&#x20;       IAM\["IAM Roles and Policies"]

&#x20;   end



&#x20;   subgraph K8S\["Kubernetes Environment"]

&#x20;       HELM\["Helm Charts"]

&#x20;       ARGO\["Argo CD GitOps"]

&#x20;       GATEWAY\["API Gateway"]

&#x20;       AUTH\["Authentication Service"]

&#x20;       PRODUCT\["Product Service"]

&#x20;       ORDER\["Order Service"]

&#x20;       PAYMENT\["Payment Service"]

&#x20;       FRONTEND\["Frontend Application"]

&#x20;       DB\["PostgreSQL Database"]

&#x20;   end



&#x20;   subgraph OBS\["Monitoring and Observability"]

&#x20;       PROM\["Prometheus"]

&#x20;       GRAF\["Grafana"]

&#x20;       CW\["AWS CloudWatch"]

&#x20;   end



&#x20;   DEV --> GIT

&#x20;   GIT --> JENKINS

&#x20;   JENKINS --> BUILD

&#x20;   BUILD --> TEST

&#x20;   TEST --> SONAR

&#x20;   SONAR --> TRIVY

&#x20;   TRIVY --> DOCKER

&#x20;   DOCKER --> ECR



&#x20;   VPC --> EKS

&#x20;   IAM --> EKS

&#x20;   ECR --> EKS

&#x20;   EKS --> HELM

&#x20;   HELM --> ARGO



&#x20;   ARGO --> GATEWAY

&#x20;   GATEWAY --> AUTH

&#x20;   GATEWAY --> PRODUCT

&#x20;   GATEWAY --> ORDER

&#x20;   GATEWAY --> PAYMENT

&#x20;   GATEWAY --> FRONTEND



&#x20;   AUTH --> DB

&#x20;   PRODUCT --> DB

&#x20;   ORDER --> DB

&#x20;   PAYMENT --> DB



&#x20;   K8S --> PROM

&#x20;   PROM --> GRAF

&#x20;   K8S --> CW

```



\### Architecture Components



| Component | Responsibility |

|---|---|

| GitHub | Source code and configuration management |

| Jenkins | CI/CD pipeline automation |

| SonarQube | Code quality analysis |

| Trivy | Vulnerability scanning |

| Docker | Application containerization |

| AWS ECR | Container image registry |

| Terraform | Infrastructure provisioning |

| AWS VPC | Cloud networking |

| Amazon EKS | Managed Kubernetes platform |

| Kubernetes | Container orchestration |

| Helm | Kubernetes package management |

| Argo CD | GitOps continuous delivery |

| Prometheus | Metrics collection |

| Grafana | Monitoring dashboards |

| CloudWatch | AWS logging and monitoring |

| PostgreSQL | Application database |



\---



\# 🔄 2. Complete CI/CD Pipeline Workflow



The following workflow describes how application code moves from development to production deployment.



```mermaid

flowchart TD

&#x20;   A\["Developer Writes Code"] --> B\["Push Code to GitHub"]

&#x20;   B --> C\["Jenkins Pipeline Trigger"]

&#x20;   C --> D\["Checkout Source Code"]

&#x20;   D --> E\["Install Dependencies"]

&#x20;   E --> F\["Build Microservices"]

&#x20;   F --> G\["Run Unit Tests"]

&#x20;   G --> H\["SonarQube Analysis"]

&#x20;   H --> I\["Quality Gate Validation"]

&#x20;   I --> J\["Trivy Dependency Scan"]

&#x20;   J --> K\["Build Docker Images"]

&#x20;   K --> L\["Trivy Image Scan"]

&#x20;   L --> M\["Push Images to AWS ECR"]

&#x20;   M --> N\["Update Deployment Manifest"]

&#x20;   N --> O\["Argo CD Synchronization"]

&#x20;   O --> P\["Deploy to AWS EKS"]

&#x20;   P --> Q\["Kubernetes Health Checks"]

&#x20;   Q --> R\["Application Monitoring"]

&#x20;   R --> S\["Pipeline Success Notification"]

```



\### Pipeline Stages



| Stage | Description | Tool |

|---|---|---|

| Source Checkout | Download application source code | GitHub |

| Dependency Installation | Install application packages | npm |

| Build | Build individual microservices | Node.js |

| Testing | Execute automated tests | Node.js Test Runner |

| Code Quality | Static code analysis | SonarQube |

| Quality Gate | Validate code quality conditions | SonarQube |

| Dependency Scan | Identify vulnerable dependencies | Trivy |

| Container Build | Create Docker images | Docker |

| Image Scan | Scan container vulnerabilities | Trivy |

| Image Publishing | Push images to registry | AWS ECR |

| Deployment Configuration | Update image references in Git | Git |

| GitOps Deployment | Synchronize cluster state | Argo CD |

| Orchestration | Run application containers | Kubernetes |

| Monitoring | Collect application metrics | Prometheus |

| Visualization | Display metrics and alerts | Grafana |



\---



\# 🔐 3. DevSecOps Security Workflow



Security is integrated throughout the software delivery lifecycle.



```mermaid

flowchart TD

&#x20;   A\["Developer Code"] --> B\["GitHub Repository"]

&#x20;   B --> C\["Source Code Analysis"]

&#x20;   C --> D\["SonarQube Quality Gate"]

&#x20;   D --> E\["Dependency Vulnerability Scan"]

&#x20;   E --> F\["Trivy Filesystem Scan"]

&#x20;   F --> G\["Docker Image Build"]

&#x20;   G --> H\["Trivy Container Scan"]

&#x20;   H --> I\["Security Validation"]

&#x20;   I --> J\["Amazon ECR"]

&#x20;   J --> K\["Secure Kubernetes Deployment"]

&#x20;   K --> L\["RBAC and IAM Policies"]

&#x20;   L --> M\["Monitoring and Audit Logs"]

```



\### Security Practices



\- Static application code analysis.

\- Dependency vulnerability scanning.

\- Docker image vulnerability scanning.

\- Secure AWS IAM permissions.

\- Kubernetes Role-Based Access Control.

\- Secure environment variable management.

\- Jenkins credential management.

\- Avoid hardcoding sensitive information.

\- Container image versioning.

\- Regular security updates.



\---



\# 📊 4. Monitoring and Observability Architecture



Prometheus and Grafana are used to monitor the Kubernetes environment and application performance.



```mermaid

flowchart TB

&#x20;   subgraph CLUSTER\["Amazon EKS Cluster"]

&#x20;       APP\["Microservices"]

&#x20;       POD\["Kubernetes Pods"]

&#x20;       NODE\["Worker Nodes"]

&#x20;       METRICS\["Metrics Endpoints"]

&#x20;   end



&#x20;   PROM\["Prometheus"]

&#x20;   GRAF\["Grafana"]

&#x20;   ALERT\["Alertmanager"]

&#x20;   CLOUD\["AWS CloudWatch"]



&#x20;   APP --> METRICS

&#x20;   POD --> METRICS

&#x20;   NODE --> METRICS



&#x20;   METRICS --> PROM

&#x20;   PROM --> GRAF

&#x20;   PROM --> ALERT



&#x20;   APP --> CLOUD

&#x20;   NODE --> CLOUD

```



\### Monitoring Capabilities



\- Kubernetes node health monitoring.

\- Pod status monitoring.

\- CPU utilization monitoring.

\- Memory utilization monitoring.

\- Application performance monitoring.

\- Deployment availability monitoring.

\- Service health monitoring.

\- Monitoring dashboards.

\- Alerting for critical conditions.

\- Centralized infrastructure logs.



\---



\# 🧩 5. Microservices Application Architecture



The application is designed around independently deployable services.



| Microservice | Responsibility |

|---|---|

| API Gateway | Routes incoming application requests |

| Authentication Service | User registration and authentication |

| Product Service | Product management |

| Order Service | Order creation and management |

| Payment Service | Payment processing integration |

| Frontend Service | User interface |

| PostgreSQL Database | Persistent data storage |



Each microservice is intended to have its own Docker image, deployment configuration and Kubernetes service.



\*\*Note:\*\* These services describe the intended application architecture. Their source code, API integrations and database relationships must be implemented and tested before claiming them as completed.



\---



\# 🛠️ 6. Technology Stack



| Category | Technology |

|---|---|

| Programming Language | JavaScript |

| Frontend | React.js |

| Backend | Node.js, Express.js |

| Version Control | Git, GitHub |

| CI/CD | Jenkins |

| Containerization | Docker |

| Cloud Platform | AWS |

| Container Registry | Amazon ECR |

| Kubernetes Platform | Amazon EKS |

| Infrastructure as Code | Terraform |

| Package Management | Helm |

| Code Quality | SonarQube |

| Security Scanning | Trivy |

| GitOps | Argo CD |

| Monitoring | Prometheus |

| Visualization | Grafana |

| Logging | AWS CloudWatch |

| Database | PostgreSQL |



\---



\# 📂 7. Project Repository Structure



```text

ultimate-microservices-cicd/

│

├── services/

│   ├── api-gateway/

│   ├── auth-service/

│   ├── product-service/

│   ├── order-service/

│   └── payment-service/

│

├── frontend/

│   ├── src/

│   ├── public/

│   └── Dockerfile

│

├── docker/

│   ├── docker-compose.yml

│   └── Dockerfiles/

│

├── jenkins/

│   └── Jenkinsfile

│

├── terraform/

│   ├── modules/

│   ├── vpc/

│   ├── eks/

│   ├── ecr/

│   ├── main.tf

│   ├── variables.tf

│   └── outputs.tf

│

├── kubernetes/

│   ├── namespaces/

│   ├── deployments/

│   ├── services/

│   ├── configmaps/

│   ├── secrets/

│   └── ingress/

│

├── helm/

│   └── microservices/

│       ├── Chart.yaml

│       ├── values.yaml

│       └── templates/

│

├── argocd/

│   ├── application.yaml

│   └── project.yaml

│

├── security/

│   ├── sonarqube/

│   └── trivy/

│

├── monitoring/

│   ├── prometheus/

│   └── grafana/

│

├── tests/

│

├── docs/

│   └── images/

│

├── .gitignore

├── .env.example

├── Jenkinsfile

└── README.md

```



\---



\# ☁️ 8. AWS Infrastructure



The project uses AWS to provide cloud infrastructure for hosting and managing the microservices application.



\### AWS Services



| Service | Purpose |

|---|---|

| Amazon VPC | Isolated networking |

| Public Subnets | Public-facing resources where required |

| Private Subnets | Application workloads |

| Internet Gateway | Internet connectivity |

| NAT Gateway | Outbound internet connectivity |

| Amazon EKS | Kubernetes cluster |

| Amazon ECR | Docker image storage |

| AWS IAM | Identity and access management |

| AWS CloudWatch | Logging and monitoring |



\### Terraform Infrastructure Management



Terraform is used to provision and manage AWS infrastructure through version-controlled configuration files.



Commands:



```bash

terraform init

terraform fmt -recursive

terraform validate

terraform plan

terraform apply

```



Infrastructure changes should be reviewed before applying them.



\---



\# 🐳 9. Docker Containerization



Each microservice is packaged into an independent Docker image.



\### Docker Commands



```bash

docker build -t auth-service:latest ./services/auth-service



docker build -t product-service:latest ./services/product-service



docker images



docker compose up -d



docker compose ps

```



\### Benefits



\- Consistent application environments.

\- Portable containers.

\- Independent service deployment.

\- Easier application scaling.

\- Simplified development and testing.



\---



\# ☸️ 10. Kubernetes Deployment



Amazon EKS provides the managed Kubernetes environment.



\### Kubernetes Resources



\- Deployments

\- Services

\- ConfigMaps

\- Secrets

\- Ingress

\- Namespaces

\- Horizontal Pod Autoscaler

\- Resource Requests and Limits

\- Readiness Probes

\- Liveness Probes



\### Kubernetes Commands



```bash

kubectl get nodes



kubectl get namespaces



kubectl get pods -A



kubectl get deployments -A



kubectl get services -A



kubectl get events -A

```



\---



\# 📦 11. Helm Deployment



Helm manages Kubernetes deployments using reusable charts and templates.



\### Helm Commands



```bash

helm lint ./helm/microservices



helm template microservices ./helm/microservices



helm upgrade --install microservices ./helm/microservices `

&#x20; --namespace production `

&#x20; --create-namespace



helm list -A

```



\---



\# 🔁 12. GitOps with Argo CD



Argo CD provides declarative GitOps-based continuous delivery.



The Git repository acts as the desired-state source for Kubernetes deployments.



\### GitOps Workflow



1\. Developer updates application code.

2\. Jenkins builds and tests the application.

3\. Docker images are built and pushed to Amazon ECR.

4\. Deployment configuration is updated in Git.

5\. Argo CD detects the configuration change.

6\. Argo CD synchronizes the Kubernetes cluster.

7\. Kubernetes runs the updated application version.



\### Benefits



\- Declarative deployments.

\- Version-controlled configurations.

\- Automated synchronization.

\- Deployment consistency.

\- Easier rollback.

\- Application health visibility.



\---



\# 📈 13. Expected Project Outcomes



After successful implementation and validation, the project will demonstrate:



\- Automated microservices CI/CD pipeline.

\- Docker-based application packaging.

\- AWS cloud infrastructure provisioning.

\- Kubernetes-based application orchestration.

\- Automated security scanning.

\- GitOps-based continuous delivery.

\- Infrastructure as Code.

\- Application and cluster monitoring.

\- Centralized logging.

\- Scalable cloud-native application deployment.



\---



\# ⚙️ 14. Prerequisites



Install the following tools:



1\. Git

2\. GitHub Account

3\. Docker Desktop

4\. Node.js and npm

5\. Jenkins

6\. AWS CLI

7\. Terraform

8\. kubectl

9\. Helm

10\. SonarQube

11\. Trivy

12\. Argo CD CLI (optional)



An AWS account with the required IAM permissions is also necessary for cloud deployment.



\---



\# 🚀 15. Project Setup



\### Clone Repository



```bash

git clone <YOUR-GITHUB-REPOSITORY-URL>



cd ultimate-microservices-cicd

```



\### Install Dependencies



Install dependencies inside each implemented Node.js service directory.



```bash

cd services/auth-service

npm install

```



\### Build Docker Images



```bash

docker build -t auth-service:local ./services/auth-service

```



\### Start Local Environment



```bash

docker compose up -d

```



\### Verify Containers



```bash

docker compose ps

```



\*\*Note:\*\* These commands require the corresponding source code, package files, Dockerfiles and Docker Compose configuration to exist.



\---



\# 🔐 16. AWS Configuration



Configure AWS CLI:



```bash

aws configure

```



Verify AWS identity:



```bash

aws sts get-caller-identity

```



Connect to the EKS cluster:



```bash

aws eks update-kubeconfig --region ap-south-1 --name microservices-eks

```



Verify Kubernetes connection:



```bash

kubectl get nodes

```



The AWS region and cluster name must match the actual Terraform configuration.



\---



\# 🧪 17. Testing and Validation



The following commands help validate the implemented components.



```bash

npm test



docker images



docker ps



terraform validate



kubectl get pods -A



kubectl get services -A



helm list -A



kubectl get nodes

```



Run each command in the appropriate project directory and environment.



\---



\# 📸 18. Project Screenshots



Add genuine screenshots after implementing and testing each component.



Recommended screenshots:



| Screenshot | File Name |

|---|---|

| Jenkins Pipeline | `jenkins-pipeline.png` |

| Jenkins Pipeline Stages | `jenkins-stages.png` |

| SonarQube Dashboard | `sonarqube-dashboard.png` |

| Trivy Scan Results | `trivy-scan.png` |

| Docker Images | `docker-images.png` |

| AWS ECR Repositories | `aws-ecr.png` |

| AWS EKS Cluster | `aws-eks.png` |

| Kubernetes Pods | `kubernetes-pods.png` |

| Argo CD Dashboard | `argocd-dashboard.png` |

| Prometheus Dashboard | `prometheus-dashboard.png` |

| Grafana Dashboard | `grafana-dashboard.png` |



Example:



```markdown

!\[Jenkins Pipeline](docs/images/jenkins-pipeline.png)



!\[AWS EKS Cluster](docs/images/aws-eks.png)



!\[Grafana Dashboard](docs/images/grafana-dashboard.png)

```



Only add image references after uploading the corresponding image files.



\---



\# 🧹 19. Infrastructure Cleanup



Remove application resources and infrastructure carefully.



Example:



```bash

helm uninstall microservices -n production



terraform destroy

```



\*\*Warning:\*\* Terraform destroy can delete AWS infrastructure and associated resources. Back up important data and review the destruction plan before proceeding.



\---



\# 💼 20. Real-World DevOps Skills Demonstrated



\- CI/CD Pipeline Automation

\- Microservices Architecture

\- Docker Containerization

\- Kubernetes Orchestration

\- AWS Cloud Infrastructure

\- Terraform Infrastructure as Code

\- Jenkins Pipeline Automation

\- GitOps with Argo CD

\- DevSecOps Integration

\- Container Security

\- Helm Deployment

\- Monitoring and Observability

\- Application Troubleshooting

\- Infrastructure Automation



\---



\---



\# 🔮 22. Future Enhancements



\- Service mesh implementation using Istio.

\- Distributed tracing using OpenTelemetry.

\- Advanced centralized logging using EFK.

\- AWS Secrets Manager integration.

\- Automated performance testing.

\- Blue-green deployment.

\- Canary deployment.

\- Advanced Kubernetes autoscaling.

\- Disaster recovery and backup automation.

\- Policy-as-Code security.



\---



\# 👩‍💻 Author



\*\*Bhagyashree Manglekar\*\*



DevOps Engineer | AWS | Azure | Kubernetes | Docker | Jenkins | Terraform | CI/CD | DevSecOps



\*\*GitHub:\*\* https://github.com/Bhagyashree0603



\---



<p align="center">

&#x20; <b>Automating Everything. Securing Every Stage. Scaling Without Limits. 🚀</b>

</p>

