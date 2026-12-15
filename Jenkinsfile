pipeline {
  agent any
  options { timestamps() }
  tools { nodejs 'node-20' } // configure a NodeJS installation named node-20 in Jenkins
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Test') {
      steps { sh 'npm test' }
    }
    stage('Build') {
      steps { sh 'npm run build' }
    }
    stage('Collect Graph Metadata') {
      steps {
        // Combine static service metadata with build/run context for the knowledge graph
        sh '''
          mkdir -p graph
          cp service-info.yaml graph/service-info.yaml
          cp dist/build-info.json graph/build-info.json
        '''
      }
    }
    stage('Archive') {
      steps {
        archiveArtifacts artifacts: 'dist/**, graph/**', fingerprint: true
      }
    }
  }
  post {
    always { echo "Build ${env.BUILD_NUMBER} finished: ${currentBuild.currentResult}" }
  }
}
