import { HazelApp } from '../hazeljs/packages/core/src/index';
import { AgentRegistry } from '../hazeljs/packages/agent/src/registry/agent.registry';
import { PipelineOrchestrator } from './orchestrator/pipeline-orchestrator';
import { PipelineConfig, PipelineStatus } from './types/pipeline';

// Create HazelJS Application (Pure HazelJS Core)
class AppModule {}
const hazelApp = new HazelApp(AppModule);

// HazelJS Agent Registry
const hazeljsRegistry = new AgentRegistry();

// Initialize HazelJS Pipeline Orchestrator
const pipelineOrchestrator = new PipelineOrchestrator(hazeljsRegistry);

// Store running pipelines
const runningPipelines = new Map<string, any>();

console.log('🚀 HazelML Pipeline Orchestrator initialized');
console.log('🔍 HazelJS Agent Registry ready for intelligent coordination');

// HazelJS Core Routes
hazelApp.get('/', async (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.status(200).send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HazelML Pipeline Orchestrator</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary: #6366f1;
            --primary-dark: #4f46e5;
            --secondary: #8b5cf6;
            --success: #10b981;
            --warning: #f59e0b;
            --danger: #ef4444;
            --dark: #1f2937;
            --light: #f9fafb;
            --border: #e5e7eb;
            --shadow: rgba(0, 0, 0, 0.1);
            --gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            min-height: 100vh;
            color: var(--dark);
            line-height: 1.6;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            background: var(--gradient);
            color: white;
            padding: 40px 30px;
            border-radius: 20px;
            margin-bottom: 30px;
            box-shadow: 0 20px 40px var(--shadow);
            position: relative;
            overflow: hidden;
        }

        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 100%);
            pointer-events: none;
        }

        .header-content {
            position: relative;
            z-index: 1;
        }

        .header h1 {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .header p {
            font-size: 1.1rem;
            opacity: 0.9;
            margin-bottom: 15px;
        }

        .hazeljs-badge {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.3);
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .dashboard {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 25px;
            margin-bottom: 30px;
        }

        .card {
            background: white;
            border-radius: 16px;
            padding: 25px;
            box-shadow: 0 10px 30px var(--shadow);
            border: 1px solid var(--border);
            transition: all 0.3s ease;
            position: relative;
        }

        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px var(--shadow);
        }

        .card-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid var(--border);
        }

        .card-header h2 {
            font-size: 1.4rem;
            font-weight: 600;
            color: var(--dark);
        }

        .card-header i {
            font-size: 1.3rem;
            color: var(--primary);
        }

        .pipeline {
            background: var(--light);
            border-left: 4px solid var(--primary);
            padding: 20px;
            margin: 15px 0;
            border-radius: 8px;
            transition: all 0.3s ease;
            position: relative;
        }

        .pipeline:hover {
            transform: translateX(5px);
            box-shadow: 0 5px 15px var(--shadow);
        }

        .status-running {
            background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
            border-left-color: var(--warning);
        }

        .status-completed {
            background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
            border-left-color: var(--success);
        }

        .status-failed {
            background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
            border-left-color: var(--danger);
        }

        .pipeline-title {
            font-weight: 600;
            color: var(--dark);
            margin-bottom: 8px;
            font-size: 1.1rem;
        }

        .pipeline-status {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 12px;
            font-weight: 500;
            margin-bottom: 8px;
        }

        .pipeline-progress {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
        }

        .progress-bar {
            flex: 1;
            height: 6px;
            background: var(--border);
            border-radius: 3px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: var(--primary);
            border-radius: 3px;
            transition: width 0.3s ease;
        }

        button {
            background: var(--primary);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-size: 14px;
        }

        button:hover {
            background: var(--primary-dark);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
        }

        button:active {
            transform: translateY(0);
        }

        .btn-secondary {
            background: var(--secondary);
        }

        .btn-secondary:hover {
            background: #7c3aed;
        }

        .btn-success {
            background: var(--success);
        }

        .btn-success:hover {
            background: #059669;
        }

        .btn-danger {
            background: var(--danger);
        }

        .btn-danger:hover {
            background: #dc2626;
        }

        textarea, input {
            width: 100%;
            padding: 12px;
            border: 2px solid var(--border);
            border-radius: 8px;
            margin: 10px 0;
            font-family: 'Monaco', 'Menlo', monospace;
            font-size: 13px;
            transition: all 0.3s ease;
            background: var(--light);
        }

        textarea:focus, input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            font-weight: 500;
            margin-bottom: 8px;
            color: var(--dark);
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }

        .stat-card {
            background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
            color: white;
            padding: 15px;
            border-radius: 12px;
            text-align: center;
        }

        .stat-value {
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 5px;
        }

        .stat-label {
            font-size: 0.9rem;
            opacity: 0.9;
        }

        .loading {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px;
            color: var(--primary);
        }

        .loading i {
            font-size: 2rem;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        .fade-in {
            animation: fadeIn 0.5s ease-in;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .pulse {
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.7; }
            100% { opacity: 1; }
        }

        @media (max-width: 768px) {
            .header h1 {
                font-size: 2rem;
            }
            
            .dashboard {
                grid-template-columns: 1fr;
            }
            
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="header-content">
                <h1>🤖 HazelML Pipeline Orchestrator</h1>
                <p>Intelligent ML Pipeline Coordination with HazelJS Framework</p>
                <span class="hazeljs-badge">
                    <i class="fas fa-bolt"></i>
                    Powered by HazelJS
                </span>
            </div>
        </div>

        <div class="dashboard">
            <div class="card fade-in">
                <div class="card-header">
                    <i class="fas fa-chart-line"></i>
                    <h2>Pipeline Status</h2>
                </div>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value" id="total-pipelines">0</div>
                        <div class="stat-label">Total</div>
                    </div>
                    <div class="stat-card" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
                        <div class="stat-value" id="completed-pipelines">0</div>
                        <div class="stat-label">Completed</div>
                    </div>
                    <div class="stat-card" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);">
                        <div class="stat-value" id="running-pipelines">0</div>
                        <div class="stat-label">Running</div>
                    </div>
                    <div class="stat-card" style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);">
                        <div class="stat-value" id="failed-pipelines">0</div>
                        <div class="stat-label">Failed</div>
                    </div>
                </div>
                <div id="pipeline-status">
                    <div class="loading">
                        <i class="fas fa-spinner fa-spin"></i>
                        <span>Loading pipeline status...</span>
                    </div>
                </div>
            </div>

            <div class="card fade-in" style="animation-delay: 0.1s;">
                <div class="card-header">
                    <i class="fas fa-rocket"></i>
                    <h2>Quick Actions</h2>
                </div>
                <div class="form-group">
                    <label>Customer Churn Prediction</label>
                    <textarea id="churn-config" placeholder="Pipeline configuration..." rows="4">{
  "name": "Customer Churn Prediction",
  "algorithm": "random-forest",
  "hyperparameters": {
    "n_estimators": 100,
    "max_depth": 10
  }
}</textarea>
                    <button onclick="createChurnPipeline()">
                        <i class="fas fa-plus"></i>
                        Create Pipeline
                    </button>
                </div>
                
                <div class="form-group">
                    <label>Fraud Detection</label>
                    <textarea id="fraud-config" placeholder="Pipeline configuration..." rows="4">{
  "name": "Fraud Detection",
  "algorithm": "neural-network",
  "hyperparameters": {
    "epochs": 100,
    "learning_rate": 0.01
  }
}</textarea>
                    <button onclick="createFraudPipeline()" class="btn-secondary">
                        <i class="fas fa-shield-alt"></i>
                        Create Pipeline
                    </button>
                </div>
            </div>
        </div>

        <div class="card fade-in" style="animation-delay: 0.2s;">
            <div class="card-header">
                <i class="fas fa-list"></i>
                <h2>Active Pipelines</h2>
            </div>
            <div id="active-pipelines">
                <div class="loading">
                    <i class="fas fa-spinner fa-spin"></i>
                    <span>Loading active pipelines...</span>
                </div>
            </div>
        </div>
    </div>

    <script>
        async function createChurnPipeline() {
            console.log('🔍 DEBUG: createChurnPipeline clicked');
            const configText = document.getElementById('churn-config').value;
            console.log('🔍 DEBUG: Config text:', configText);
            
            try {
                const config = JSON.parse(configText);
                console.log('🔍 DEBUG: Parsed config:', config);
                await createPipeline(config);
            } catch (parseError) {
                console.error('🔍 DEBUG: JSON parse error:', parseError);
                showNotification('Invalid JSON configuration: ' + parseError.message, 'error');
            }
        }

        async function createFraudPipeline() {
            console.log('🔍 DEBUG: createFraudPipeline clicked');
            const configText = document.getElementById('fraud-config').value;
            console.log('🔍 DEBUG: Config text:', configText);
            
            try {
                const config = JSON.parse(configText);
                console.log('🔍 DEBUG: Parsed config:', config);
                await createPipeline(config);
            } catch (parseError) {
                console.error('🔍 DEBUG: JSON parse error:', parseError);
                showNotification('Invalid JSON configuration: ' + parseError.message, 'error');
            }
        }

        async function createPipeline(config) {
            console.log('🔍 DEBUG: createPipeline called with config:', config);
            
            try {
                console.log('🔍 DEBUG: Sending POST request to /pipelines');
                const response = await fetch('/pipelines', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(config)
                });
                
                console.log('🔍 DEBUG: Response status:', response.status);
                const result = await response.json();
                console.log('🔍 DEBUG: Response data:', result);
                
                showNotification('Pipeline created: ' + result.pipelineId, 'success');
                loadPipelines();
            } catch (error) {
                console.error('🔍 DEBUG: Error creating pipeline:', error);
                showNotification('Error creating pipeline: ' + error.message, 'error');
            }
        }

        async function executePipeline(pipelineId) {
            try {
                const response = await fetch('/pipelines/' + pipelineId + '/execute', {
                    method: 'POST'
                });
                
                const result = await response.json();
                alert('Pipeline execution started: ' + result.status);
                loadPipelines();
            } catch (error) {
                alert('Error executing pipeline: ' + error.message);
            }
        }

        async function loadPipelines() {
            console.log('🔍 DEBUG: loadPipelines called');
            
            try {
                console.log('🔍 DEBUG: Fetching pipelines from /pipelines');
                const response = await fetch('/pipelines');
                console.log('🔍 DEBUG: Pipelines response status:', response.status);
                
                const pipelines = await response.json();
                console.log('🔍 DEBUG: Pipelines data:', pipelines);
                
                // Update stats
                const totalPipelines = pipelines.length;
                const completedPipelines = pipelines.filter(p => p.status === 'completed').length;
                const runningPipelines = pipelines.filter(p => p.status === 'running').length;
                const failedPipelines = pipelines.filter(p => p.status === 'failed').length;
                
                console.log('🔍 DEBUG: Stats - Total:', totalPipelines, 'Completed:', completedPipelines, 'Running:', runningPipelines, 'Failed:', failedPipelines);
                
                document.getElementById('total-pipelines').textContent = totalPipelines;
                document.getElementById('completed-pipelines').textContent = completedPipelines;
                document.getElementById('running-pipelines').textContent = runningPipelines;
                document.getElementById('failed-pipelines').textContent = failedPipelines;
                
                // Update pipeline list
                const container = document.getElementById('active-pipelines');
                
                if (pipelines.length === 0) {
                    container.innerHTML = '<div class="loading"><i class="fas fa-inbox"></i><span>No pipelines found</span></div>';
                    return;
                }
                
                container.innerHTML = pipelines.map(pipeline => {
                    const statusIcon = getStatusIcon(pipeline.status);
                    const statusClass = 'status-' + pipeline.status;
                    const progressColor = getProgressColor(pipeline.status);
                    
                    return '<div class="pipeline ' + statusClass + ' fade-in">' +
                        '<div class="pipeline-title">' + pipeline.name + '</div>' +
                        '<div class="pipeline-status">' + statusIcon + ' ' + pipeline.status.toUpperCase() + '</div>' +
                        '<div class="pipeline-progress">' +
                            '<span>' + pipeline.progress + '%</span>' +
                            '<div class="progress-bar">' +
                                '<div class="progress-fill" style="width: ' + pipeline.progress + '%; background: ' + progressColor + '"></div>' +
                            '</div>' +
                        '</div>' +
                        '<div style="font-size: 12px; color: #666; margin-bottom: 10px;">' +
                            'Steps: ' + pipeline.completedSteps + '/' + pipeline.steps + ' | ' +
                            'ID: ' + pipeline.id.substring(0, 8) + '...' +
                        '</div>' +
                        '<div style="display: flex; gap: 8px; flex-wrap: wrap;">' +
                            '<button onclick="executePipeline(\\'' + pipeline.id + '\\')" class="btn-success">' +
                                '<i class="fas fa-play"></i> Execute' +
                            '</button>' +
                            '<button onclick="viewPipelineDetails(\\'' + pipeline.id + '\\')" class="btn-secondary">' +
                                '<i class="fas fa-eye"></i> Details' +
                            '</button>' +
                            (pipeline.status === 'running' ? 
                                '<button onclick="cancelPipeline(\\'' + pipeline.id + '\\')" class="btn-danger">' +
                                    '<i class="fas fa-stop"></i> Cancel' +
                                '</button>' : ''
                            ) +
                        '</div>' +
                        '</div>';
                }).join('');
                
                // Update pipeline status container
                const statusContainer = document.getElementById('pipeline-status');
                if (pipelines.length > 0) {
                    const recentPipelines = pipelines.slice(0, 3);
                    statusContainer.innerHTML = recentPipelines.map(pipeline => {
                        const statusIcon = getStatusIcon(pipeline.status);
                        const statusClass = 'status-' + pipeline.status;
                        
                        return '<div class="pipeline ' + statusClass + '" style="margin-bottom: 10px;">' +
                            '<div style="display: flex; justify-content: space-between; align-items: center;">' +
                                '<div>' +
                                    '<div style="font-weight: 600; font-size: 14px;">' + pipeline.name + '</div>' +
                                    '<div style="font-size: 12px; color: #666;">' + statusIcon + ' ' + pipeline.status + '</div>' +
                                '</div>' +
                                '<div style="text-align: right;">' +
                                    '<div style="font-weight: 600; font-size: 16px;">' + pipeline.progress + '%</div>' +
                                    '<div style="font-size: 10px; color: #999;">' + pipeline.completedSteps + '/' + pipeline.steps + ' steps</div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="progress-bar" style="margin-top: 8px;">' +
                                '<div class="progress-fill" style="width: ' + pipeline.progress + '%; background: ' + getProgressColor(pipeline.status) + '"></div>' +
                            '</div>' +
                        '</div>';
                    }).join('');
                } else {
                    statusContainer.innerHTML = '<div class="loading"><i class="fas fa-inbox"></i><span>No pipelines found</span></div>';
                }
                
            } catch (error) {
                console.error('🔍 DEBUG: Error loading pipelines:', error);
                document.getElementById('active-pipelines').innerHTML = 
                    '<div class="loading"><i class="fas fa-exclamation-triangle"></i><span>Error loading pipelines</span></div>';
                document.getElementById('pipeline-status').innerHTML = 
                    '<div class="loading"><i class="fas fa-exclamation-triangle"></i><span>Error loading pipelines</span></div>';
                
                showNotification('Failed to load pipelines: ' + error.message, 'error');
            }
        }

        function getStatusIcon(status) {
            const icons = {
                'running': '<i class="fas fa-spinner fa-spin"></i>',
                'completed': '<i class="fas fa-check-circle"></i>',
                'failed': '<i class="fas fa-times-circle"></i>',
                'pending': '<i class="fas fa-clock"></i>',
                'paused': '<i class="fas fa-pause-circle"></i>'
            };
            return icons[status] || '<i class="fas fa-question-circle"></i>';
        }

        function getProgressColor(status) {
            const colors = {
                'running': '#f59e0b',
                'completed': '#10b981',
                'failed': '#ef4444',
                'pending': '#6366f1',
                'paused': '#8b5cf6'
            };
            return colors[status] || '#6366f1';
        }

        async function executePipeline(pipelineId) {
            try {
                const response = await fetch('/pipelines/' + pipelineId + '/execute', {
                    method: 'POST'
                });
                
                const result = await response.json();
                showNotification('Pipeline execution started!', 'success');
                loadPipelines();
            } catch (error) {
                showNotification('Error executing pipeline: ' + error.message, 'error');
            }
        }

        async function cancelPipeline(pipelineId) {
            try {
                const response = await fetch('/pipelines/' + pipelineId + '/cancel', {
                    method: 'POST'
                });
                
                const result = await response.json();
                showNotification('Pipeline cancelled!', 'warning');
                loadPipelines();
            } catch (error) {
                showNotification('Error cancelling pipeline: ' + error.message, 'error');
            }
        }

        function viewPipelineDetails(pipelineId) {
            showNotification('Pipeline details: ' + pipelineId, 'info');
        }

        function showNotification(message, type) {
            const notification = document.createElement('div');
            notification.className = 'notification ' + type;
            notification.innerHTML = '<i class="fas fa-' + getNotificationIcon(type) + '"></i> ' + message;
            notification.style.cssText = 'position: fixed; top: 20px; right: 20px; padding: 15px 20px; border-radius: 8px; color: white; font-weight: 500; z-index: 1000; animation: slideIn 0.3s ease; background: ' + getNotificationColor(type) + ';';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }, 3000);
        }

        function getNotificationIcon(type) {
            const icons = {
                'success': 'check-circle',
                'error': 'times-circle',
                'warning': 'exclamation-triangle',
                'info': 'info-circle'
            };
            return icons[type] || 'info-circle';
        }

        function getNotificationColor(type) {
            const colors = {
                'success': '#10b981',
                'error': '#ef4444',
                'warning': '#f59e0b',
                'info': '#6366f1'
            };
            return colors[type] || '#6366f1';
        }

        // Add CSS animations
        const style = document.createElement('style');
        style.textContent = '@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } } @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }';
        document.head.appendChild(style);

        // Load pipelines on page load
        loadPipelines();
        
        // Refresh every 5 seconds
        setInterval(loadPipelines, 5000);
    </script>
</body>
</html>
  `);
});

// Create pipeline
hazelApp.post('/pipelines', async (req, res) => {
  console.log('🔍 DEBUG: POST /pipelines endpoint called');
  console.log('🔍 DEBUG: Request headers:', req.headers);
  console.log('🔍 DEBUG: Request body:', req.body);
  
  try {
    const body = req.body as any;
    console.log('🔍 DEBUG: Parsed request body:', body);
    
    const pipelineConfig: PipelineConfig = {
      id: `pipeline_${Date.now()}`,
      name: body.name,
      description: `${body.name} pipeline created with HazelJS`,
      steps: [
        {
          id: 'preprocess',
          name: 'Data Preprocessing',
          agent: 'data-preprocessor',
          config: body.preprocessing || {},
          dependencies: []
        },
        {
          id: 'train',
          name: 'Model Training',
          agent: 'model-trainer',
          config: {
            algorithm: body.algorithm,
            hyperparameters: body.hyperparameters,
            crossValidation: true,
            testSplit: 0.2
          },
          dependencies: ['preprocess']
        },
        {
          id: 'validate',
          name: 'Model Validation',
          agent: 'model-validator',
          config: {
            metrics: ['accuracy', 'precision', 'recall', 'f1'],
            crossValidation: true,
            testSet: true
          },
          dependencies: ['train']
        },
        {
          id: 'deploy',
          name: 'Model Deployment',
          agent: 'deployment-agent',
          config: {
            environment: 'staging',
            scaling: 'single',
            monitoring: true
          },
          dependencies: ['validate']
        }
      ],
      data: {
        type: 'file',
        path: '/data/sample_dataset.csv',
        format: 'csv'
      },
      training: {
        algorithm: body.algorithm,
        hyperparameters: body.hyperparameters,
        crossValidation: true,
        testSplit: 0.2
      },
      validation: {
        metrics: ['accuracy', 'precision', 'recall', 'f1'],
        crossValidation: true,
        testSet: true
      },
      deployment: {
        environment: 'staging',
        scaling: 'single',
        monitoring: true
      }
    };
    
    console.log('🔍 DEBUG: Created pipeline config:', pipelineConfig);

    // Store pipeline configuration in both places
    runningPipelines.set(pipelineConfig.id, pipelineConfig);
    
    // Also store in orchestrator for GET /pipelines endpoint
    await pipelineOrchestrator.storePipelineConfig(pipelineConfig);

    console.log('🔍 DEBUG: Pipeline stored in both Maps, ID:', pipelineConfig.id);

    res.status(201).json({
      pipelineId: pipelineConfig.id,
      status: 'created',
      message: 'Pipeline created successfully with HazelJS coordination'
    });

  } catch (error) {
    console.error('Error creating pipeline:', error);
    res.status(500).json({
      error: 'Failed to create pipeline',
      details: (error as Error).message
    });
  }
});

// Execute pipeline
hazelApp.post('/pipelines/:id/execute', async (req, res) => {
  console.log('🔍 DEBUG: POST /pipelines/:id/execute endpoint called');
  console.log('🔍 DEBUG: Request params:', req.params);
  console.log('🔍 DEBUG: Request URL:', req.url);
  
  try {
    const pipelineId = req.params?.id as string;
    console.log('🔍 DEBUG: Extracted pipelineId:', pipelineId);
    
    // Fallback: extract from URL if params is empty
    const fallbackId = req.url?.split('/')[2];
    console.log('🔍 DEBUG: Fallback pipelineId from URL:', fallbackId);
    const finalPipelineId = pipelineId || fallbackId || '';
    console.log('🔍 DEBUG: Final pipelineId to use:', finalPipelineId);
    
    const pipelineConfig = runningPipelines.get(finalPipelineId);
    console.log('🔍 DEBUG: Pipeline config from runningPipelines:', pipelineConfig ? 'found' : 'not found');

    if (!pipelineConfig) {
      console.log('🔍 DEBUG: Pipeline not found, returning 404');
      res.status(404).json({ error: 'Pipeline not found' });
      return;
    }

    console.log(`🚀 HazelML: Executing pipeline ${finalPipelineId}`);
    
    // Execute pipeline using HazelJS orchestration
    console.log('🔍 DEBUG: Calling pipelineOrchestrator.executePipeline...');
    
    // Execute pipeline with real HazelJS coordination
    const result = await pipelineOrchestrator.executePipeline(pipelineConfig);
    console.log('🔍 DEBUG: Real pipeline execution result:', result);

    res.status(200).json({
      pipelineId: finalPipelineId,
      status: result.status,
      message: 'Pipeline execution completed',
      executionTime: new Date().toISOString(),
      metrics: result.metrics,
      artifacts: result.artifacts
    });

  } catch (error) {
    console.error('🔍 DEBUG: Error executing pipeline:', error);
    res.status(500).json({
      error: 'Failed to execute pipeline',
      details: (error as Error).message
    });
  }
});

// Get pipeline status
hazelApp.get('/pipelines/:id/status', async (req, res) => {
  try {
    const pipelineId = req.params?.id as string;
    const status = await pipelineOrchestrator.getPipelineStatus(pipelineId);

    if (!status) {
      res.status(404).json({ error: 'Pipeline not found' });
      return;
    }

    res.status(200).json(status);

  } catch (error) {
    console.error('Error getting pipeline status:', error);
    res.status(500).json({
      error: 'Failed to get pipeline status',
      details: (error as Error).message
    });
  }
});

// Get all pipelines
hazelApp.get('/pipelines', async (req, res) => {
  console.log('🔍 DEBUG: GET /pipelines endpoint called');
  try {
    const pipelines = await pipelineOrchestrator.getAllPipelineConfigs();
    const statuses = await pipelineOrchestrator.getAllPipelineStatuses();

    const pipelineList = pipelines.map(pipeline => {
      const status = statuses.find(s => s.id === pipeline.id);
      const pipelineData = {
        id: pipeline.id,
        name: pipeline.name,
        description: pipeline.description,
        status: status?.status || 'pending',
        progress: status?.progress || 0,
        startTime: status?.startTime,
        endTime: status?.endTime,
        steps: pipeline.steps.length,
        completedSteps: status?.progress ? Math.floor((status.progress / 100) * pipeline.steps.length) : 0
      };
      
      console.log('🔍 DEBUG: Pipeline data for', pipeline.id, ':', pipelineData);
      return pipelineData;
    });

    console.log('🔍 DEBUG: Sending pipeline list response:', pipelineList);
    res.status(200).json(pipelineList);

  } catch (error) {
    console.error('🔍 DEBUG: Error getting pipelines:', error);
    res.status(500).json({
      error: 'Failed to get pipelines',
      details: (error as Error).message
    });
  }
});

// Get pipeline metrics
hazelApp.get('/pipelines/:id/metrics', async (req, res) => {
  try {
    const pipelineId = req.params?.id as string;
    const metrics = await pipelineOrchestrator.getPipelineMetrics(pipelineId);

    if (!metrics) {
      res.status(404).json({ error: 'Pipeline not found' });
      return;
    }

    res.status(200).json(metrics);

  } catch (error) {
    console.error('Error getting pipeline metrics:', error);
    res.status(500).json({
      error: 'Failed to get pipeline metrics',
      details: (error as Error).message
    });
  }
});

// Health check
hazelApp.get('/health', async (req, res) => {
  const pipelines = await pipelineOrchestrator.getAllPipelineConfigs();
  const statuses = await pipelineOrchestrator.getAllPipelineStatuses();

  res.status(200).json({
    status: 'healthy',
    service: 'HazelML Pipeline Orchestrator - Pure HazelJS Core',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    agentRegistry: {
      totalAgents: 5,
      activeAgents: ['data-preprocessor', 'model-trainer', 'model-validator', 'deployment-agent', 'pipeline-orchestrator'],
      registeredAgents: hazeljsRegistry.getAllAgents().map(a => a.name)
    },
    pipelines: {
      total: pipelines.length,
      running: statuses.filter(s => s.status === 'running').length,
      completed: statuses.filter(s => s.status === 'completed').length,
      failed: statuses.filter(s => s.status === 'failed').length
    }
  });
});

// Start HazelJS server (Pure HazelJS Core)
const PORT = parseInt(process.env.PORT || '3000');

hazelApp.listen(PORT).then(() => {
  console.log('🚀 HazelML Pipeline Orchestrator running on port ' + PORT);
  console.log('📊 Dashboard: http://localhost:' + PORT);
  console.log('🤖 HazelML API: http://localhost:' + PORT);
  console.log('📈 Pipeline Status: http://localhost:' + PORT + '/pipelines');
  console.log('🔍 Health Check: http://localhost:' + PORT + '/health');
  console.log('🛡️ HazelJS Agents: 5 active');
  console.log('🔍 HazelJS Agent Registry: data-preprocessor, model-trainer, model-validator, deployment-agent, pipeline-orchestrator');
  console.log('⚡ Pure HazelJS Core - Intelligent ML Pipeline Coordination!');
});
