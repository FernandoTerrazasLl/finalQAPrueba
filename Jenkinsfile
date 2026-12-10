pipeline {
    agent any
    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
    }
    parameters {
        string(name: 'BROWSERSTACK_APP_ID', defaultValue: 'bs://05e741813261069821afa5591b6eaea9a43ed24c',
               description: 'App ID del APK de Tienda QA ya subido')
        choice(name: 'INCISO', choices: ['todos', 'inciso1', 'inciso2', 'inciso3'],
               description: 'Inciso que se ejecutará en BrowserStack')
    }
    environment {
        PATH = "/opt/homebrew/bin:${env.PATH}"
    }
    stages {
        stage('Checkout GitHub') {
            steps {
                deleteDir()
                checkout scm
                sh 'git rev-parse HEAD'
            }
        }
        stage('Preparación') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Inciso 4 - Appium en BrowserStack') {
            steps {
                withEnv(["BROWSERSTACK_APP_ID=${params.BROWSERSTACK_APP_ID}", "QA2_INCISO=${params.INCISO}"]) {
                    withCredentials([usernamePassword(credentialsId: 'browserstack-account',
                                                       usernameVariable: 'BROWSERSTACK_USERNAME',
                                                       passwordVariable: 'BROWSERSTACK_ACCESS_KEY')]) {
                        sh '''
                            set +x
                            if [ "$QA2_INCISO" = todos ]; then
                                npx wdio run wdio.conf.js
                            else
                                npx wdio run wdio.conf.js --cucumberOpts.tagExpression="@$QA2_INCISO"
                            fi
                        '''
                    }
                }
            }
        }
    }
    post {
        always {
            junit testResults: 'reports/junit/*-junit-reporter.log', allowEmptyResults: true
            archiveArtifacts artifacts: 'reports/**,allure-results/**', allowEmptyArchive: true
            script {
                if (fileExists('allure-results')) {
                    allure results: [[path: 'allure-results']]
                }
            }
        }
    }
}
