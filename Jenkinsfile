// Week 15: Jenkins CI/CD practice (GitHub Actions equivalent in .github/workflows).
pipeline {
  agent any
  stages {
    stage('Build') { steps { sh 'cd backend && mvn -B package -DskipTests' } }
    stage('Test') { steps { sh 'cd backend && mvn -B verify' } }
    stage('Sonar') { steps { sh 'cd backend && mvn -B sonar:sonar' } } // TODO week 11
    stage('Docker') { steps { sh 'docker build -t taskflow-backend ./backend' } }
  }
}
