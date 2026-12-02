variable "aws_region" {
  description = "AWS deployment region"
  type        = string
  default     = "ap-south-1"
}

variable "cluster_name" {
  description = "EKS cluster name"
  type        = string
  default     = "ultimate-microservices-eks"
}

variable "kubernetes_version" {
  description = "EKS Kubernetes version"
  type        = string
  default     = "1.34"
}

variable "vpc_id" {
  description = "Existing AWS VPC"
  type        = string
  default     = "vpc-05b203eb59a68346d"
}

variable "subnet_ids" {
  description = "Existing subnet IDs across three availability zones"
  type        = list(string)

  default = [
    "subnet-0e44307a72c2b4e12",
    "subnet-0577e9571e0a51350",
    "subnet-0d2a27f875b5c78eb"
  ]
}

variable "instance_type" {
  description = "EKS worker node instance type"
  type        = string
  default     = "t3.medium"
}