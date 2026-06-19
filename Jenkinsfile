pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies for testing...'
                // Spins up a temporary Node container to run npm install
                sh 'docker run --rm -v $(pwd)/app:/usr/src/app -w /usr/src/app node:18-alpine npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running application tests...'
                // Runs the test script we defined in package.json
                sh 'docker run --rm -v $(pwd)/app:/usr/src/app -w /usr/src/app node:18-alpine npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building production Docker image...'
                // Builds the final production-ready image using our Dockerfile
                sh 'docker build -t magic-app:latest .'
            }
        }
    }
}