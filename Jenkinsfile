pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        DOCKER_BUILDKIT = '1'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    def services = [
                        'api-gateway',
                        'auth-service',
                        'product-service',
                        'order-service',
                        'payment-service'
                    ]

                    services.each { service ->
                        dir("backend/${service}") {
                            sh 'npm install'
                        }
                    }
                }
            }
        }

        stage('Validate JavaScript') {
            steps {
                sh '''
                    set -e
                    for service in api-gateway auth-service product-service order-service payment-service; do
                        echo "Checking $service"
                        find "backend/$service" -name "*.js" -not -path "*/node_modules/*" -exec node --check {} \\;
                    done
                '''
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    sh 'sonar-scanner'
                }
            }
        }

        stage('Trivy Security Scan') {
            steps {
                sh 'trivy fs --exit-code 1 --severity CRITICAL .'
            }
        }

        stage('Build Docker Images') {
            steps {
                script {
                    def services = [
                        'api-gateway',
                        'auth-service',
                        'product-service',
                        'order-service',
                        'payment-service'
                    ]

                    services.each { service ->
                        sh "docker build -t ${service}:${BUILD_NUMBER} ./backend/${service}"
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Microservices CI pipeline completed successfully.'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs.'
        }
        always {
            echo 'Jenkins pipeline execution finished.'
        }
    }
}
