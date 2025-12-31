pipeline {
    agent any

    parameters {
        choice(name: 'APP_NAME', choices: ['wca-ui-portal'], description: 'Select the app to build and deploy')
        choice(name: 'DEPLOY_ENV', choices: ['DEV', 'QA', 'STAGE'], description: 'Select target environment')
        booleanParam(name: 'SkipScan', defaultValue: false, description: 'Skip Sonar Scan')
        booleanParam(name: 'SkipTest', defaultValue: false, description: 'Skip Unit Tests')
        booleanParam(name: 'Deploy', defaultValue: false, description: 'Enable push image to ECR & Deploy')
    }

    environment {
        K8S_API_ENDPOINT = credentials('k8s-api')
    }

    stages {

        stage("Initialize Variables") {
            steps {
                script {
                    echo "Initializing variables for ${params.APP_NAME} in ${params.DEPLOY_ENV} environment..."

                    def appName = params.APP_NAME
                    def envName = params.DEPLOY_ENV

                    if (envName == 'DEV') {
                        env.NAME_SPACE = "platform-web-dev"
                        env.DEPLOY_ENVIRONMENT = "${appName}-sg-dev"
                    } else if (envName == 'QA') {
                        env.NAME_SPACE = "platform-web-qa"
                        env.DEPLOY_ENVIRONMENT = "${appName}-sg-qa"
                    } else if (envName == 'STAGE') {
                        env.NAME_SPACE = "platform-web-stage"
                        env.DEPLOY_ENVIRONMENT = "${appName}-sg-stage"
                    }

                    // App-specific repo name
                    env.ECRREPOURI = "046368006331.dkr.ecr.ap-southeast-1.amazonaws.com/${appName}-service"
                    env.DOCKERPUSHURL = "https://046368006331.dkr.ecr.ap-southeast-1.amazonaws.com/${appName}-service"

                    // Common Variables
                    env.BRANCH_NAME = sh(script: 'git rev-parse --abbrev-ref HEAD', returnStdout: true).trim()
                    env.TAG = sh(script: "date +%Y-%m-%d-%H-%M-%S", returnStdout: true).trim()
                    env.IMAGE = "${env.ECRREPOURI}:${env.TAG}"
                    env.HELM_CHART_REPO = "oci://046368006331.dkr.ecr.ap-southeast-1.amazonaws.com/core-microservice"
                    env.CHART_VERSION = "1.12.0"
                    env.CHART_PATH = "helm"

                    echo "App: ${appName}"
                    echo "Namespace: ${env.NAME_SPACE}"
                    echo "Image: ${env.IMAGE}"
                }
            }
        }

        stage("Unit Test cases") {
            when { expression { !params.SkipTest } }
            steps {
                script {
                    echo "Running unit tests for ${params.APP_NAME}"
                    sh """
                        cd ${env.WORKSPACE}/apps/${params.APP_NAME}
                        npm install --unsafe-perm --legacy-peer-deps
                        npm run test
                    """
                }
            }
        }

        stage('Sonar Scan') {
            when { expression { !params.SkipScan } }
            environment { scannerHome = tool 'sonar-scanner' }
            steps {
                withSonarQubeEnv('sonarqube') {
                    sh """
                        cd ${env.WORKSPACE}/apps/${params.APP_NAME}
                        ${scannerHome}/bin/sonar-scanner \
                            -Dsonar.projectKey=${params.APP_NAME}-${params.DEPLOY_ENV} \
                            -Dsonar.sources=src \
                            -Dsonar.exclusions=**/node_modules/**,**/*.spec.ts
                    """
                }
            }
        }

        stage("Quality gate") {
            when { expression { !params.SkipScan } }
            steps {
                waitForQualityGate abortPipeline: false
            }
        }

        stage("Docker Build") {
            when { expression { params.Deploy } }
            steps {
                script {
                    echo "Building Docker image for ${params.APP_NAME}"
                    sh """
                        docker build -t ${env.ECRREPOURI}:${env.TAG} \
                            -f ${env.WORKSPACE}/apps/${params.APP_NAME}/Dockerfile \
                            --build-arg DEPLOYMENT_ENV=${params.DEPLOY_ENV.toLowerCase()} \
                            --build-arg DEPLOYMENT_COUNTRY_CODE=sg \
                            --build-arg DEPLOYMENT_REGION=Singapore \
                            --no-cache ${env.WORKSPACE}
                    """
                }
            }
        }

        stage("Docker Push") {
            when { expression { params.Deploy } }
            steps {
                script {
                    sh("eval \$(aws2 ecr get-login --no-include-email)")
                    docker.withRegistry("${env.DOCKERPUSHURL}", "ecr:ap-southeast-1:aws-creds") {
                        docker.image("${env.IMAGE}").push()
                    }
                }
            }
        }

        stage("K8s Deployment") {
            when { expression { params.Deploy } }
            steps {
                script {
                    withKubeConfig(
                        caCertificate: '',
                        clusterName: 'sme-preprod',
                        credentialsId: 'kubernetes-service-account',
                        serverUrl: "${K8S_API_ENDPOINT}"
                    ) {
                        sh """
                            helm upgrade --namespace ${env.NAME_SPACE} \
                                --install --reset-values --force \
                                --values ${env.CHART_PATH}/${env.DEPLOY_ENVIRONMENT}-values.yaml \
                                --set image.tag=${env.TAG} --set image.repository=${env.ECRREPOURI}\
                                --wait ${env.DEPLOY_ENVIRONMENT} ${env.HELM_CHART_REPO} \
                                --version ${env.CHART_VERSION}
                        """
                    }
                }
            }
        }
    }
}
