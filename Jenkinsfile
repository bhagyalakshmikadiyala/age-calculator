pipeline {

    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code downloaded from GitHub'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build \
                    -t age-calculator:${BUILD_NUMBER} .
                '''
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    # Remove an old backup if present
                    docker rm -f age-calculator-backup || true

                    # Stop and rename the old container
                    if docker inspect age-calculator >/dev/null 2>&1; then
                        docker stop age-calculator
                        docker rename age-calculator age-calculator-backup
                    fi

                    # Start the new container
                    if ! docker run -d \
                        --name age-calculator \
                        --restart unless-stopped \
                        -p 80:80 \
                        age-calculator:${BUILD_NUMBER}; then

                        # Restore previous container
                        if docker inspect age-calculator-backup >/dev/null 2>&1; then
                            docker rename age-calculator-backup age-calculator
                            docker start age-calculator
                        fi

                        exit 1
                    fi

                    # Wait for website response
                    for i in $(seq 1 15); do
                        if curl -fsS http://13.201.186.184/ >/dev/null; then
                            docker rm -f age-calculator-backup || true
                            echo "Deployment successful"
                            exit 0
                        fi
                        sleep 2
                    done

                    # Rollback if new deployment fails
                    docker rm -f age-calculator

                    if docker inspect age-calculator-backup >/dev/null 2>&1; then
                        docker rename age-calculator-backup age-calculator
                        docker start age-calculator
                    fi

                    exit 1
                '''
            }
        }

        stage('Verify Website') {
            steps {
                sh '''
                    curl -f http://13.201.186.184/
                    echo "Website verification successful"
                '''
            }
        }
    }

    post {
        success {
            echo 'Age Calculator deployment completed!'
        }

        failure {
            echo 'Pipeline failed. Check Jenkins console output.'
        }
    }
}
