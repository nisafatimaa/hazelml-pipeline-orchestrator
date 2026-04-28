# HazelML Pipeline Orchestrator

Intelligent ML Pipeline Coordination with HazelJS Framework
## Installation

### Prerequisites
- Node.js 16+
- HazelJS framework (installed separately)

### Setup
1. Clone HazelJS repository: `git clone https://github.com/hazel-js/hazeljs.git`
2. Build HazelJS: `cd hazeljs && npm install && npm run build`
3. Clone this repository: `git clone https://github.com/YOUR_USERNAME/hazelml-pipeline-orchestrator.git`
4. Install dependencies: `cd hazelml-pipeline-orchestrator && npm install`
5. Start the application: `npm run dev`

## 🚀 Features

- **Smart Agent Coordination** - HazelJS Agent Registry manages multiple ML agents
- **Intelligent Pipeline Orchestration** - @Delegate decorators for workflow automation
- **Real-time Monitoring** - Live pipeline status and performance metrics
- **Multi-Algorithm Support** - Random Forest, Neural Networks, SVM, K-Means
- **Intelligent Hyperparameter Optimization** - Grid search, random search, Bayesian optimization
- **Automated Model Validation** - Cross-validation and performance evaluation
- **Smart Deployment** - Intelligent scaling and rollback strategies

## 🛠️ HazelJS Agents

### 1. DataPreprocessorAgent
- Intelligent data cleaning and transformation
- Smart outlier detection and removal
- Automated missing value handling
- Feature engineering with interaction terms

### 2. ModelTrainerAgent
- Multiple ML algorithms (RF, NN, SVM, Linear Regression, K-Means)
- Intelligent hyperparameter optimization
- Real-time training progress tracking
- Cross-validation integration

### 3. ModelValidatorAgent
- Comprehensive model validation
- Performance metrics calculation
- Overfitting/underfitting detection
- Feature importance analysis

### 4. DeploymentAgent
- Intelligent model deployment
- Auto-scaling based on load
- Health monitoring and alerts
- Rollback strategies

### 5. PipelineOrchestrator
- HazelJS @Delegate coordination
- Real-time pipeline monitoring
- Event tracking and logging
- Error handling and recovery

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│              HazelML Pipeline Orchestrator                  │
├─────────────────────────────────────────────────────────────┤
│  Web Dashboard (HTML/JavaScript)                            │
│  ├── Pipeline Builder                                       │
│  ├── Real-time Status Monitoring                             │
│  └── Quick Actions                                        │
├─────────────────────────────────────────────────────────────┤
│  HazelJS Core Framework                                    │
│  ├── HazelApp for API endpoints                           │
│  ├── Native HTTP Routing                                   │
│  └── Built-in Middleware                                   │
├─────────────────────────────────────────────────────────────┤
│  HazelJS Agent Registry                                    │
│  ├── DataPreprocessorAgent (@Agent + @Tool)             │
│  ├── ModelTrainerAgent (@Agent + @Tool)                   │
│  ├── ModelValidatorAgent (@Agent + @Tool)                 │
│  ├── DeploymentAgent (@Agent + @Tool)                      │
│  └── PipelineOrchestrator (@Agent + @Delegate)          │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- HazelJS packages built
- TypeScript

### Installation

```bash
# Clone the project
git clone <repository-url>
cd hazelml-pipeline-orchestrator

# Install dependencies
npm install

# Build HazelJS packages (if needed)
cd ../hazeljs
npm run build

# Start the orchestrator
cd ../hazelml-pipeline-orchestrator
npm run dev
```

### Quick Start

1. **Access Dashboard**: http://localhost:3000
2. **Create Pipeline**: Use the web interface or API
3. **Monitor Progress**: Real-time status updates
4. **View Metrics**: Performance analytics and insights

## 📊 API Endpoints

### Pipeline Management
- `POST /pipelines` - Create new pipeline
- `POST /pipelines/:id/execute` - Execute pipeline
- `GET /pipelines/:id/status` - Get pipeline status
- `GET /pipelines` - List all pipelines
- `GET /pipelines/:id/metrics` - Get pipeline metrics

### Monitoring
- `GET /health` - System health check
- `GET /pipelines/:id/events` - Pipeline events
- `GET /pipelines/:id/performance` - Performance data

## 🧪 Testing

### Create Customer Churn Pipeline

```bash
curl -X POST http://localhost:3000/pipelines \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Customer Churn Prediction",
    "algorithm": "random-forest",
    "hyperparameters": {
      "n_estimators": 100,
      "max_depth": 10
    }
  }'
```

### Execute Pipeline

```bash
curl -X POST http://localhost:3000/pipelines/pipeline_123/execute
```

### Check Pipeline Status

```bash
curl http://localhost:3000/pipelines/pipeline_123/status
```

## 🎯 Use Cases

### 1. Customer Churn Prediction
- Data preprocessing with feature engineering
- Random Forest model training
- Cross-validation and performance evaluation
- Automated deployment to staging

### 2. Fraud Detection
- Real-time data stream processing
- Neural Network model training
- Anomaly detection and alerting
- Model performance monitoring

### 3. Image Classification
- CNN model training with TensorFlow
- Data augmentation and preprocessing
- Model validation with ROC curves
- Scalable deployment with auto-scaling

## 🔧 Configuration

### Pipeline Configuration

```json
{
  "name": "My ML Pipeline",
  "algorithm": "random-forest",
  "hyperparameters": {
    "n_estimators": 100,
    "max_depth": 10,
    "learning_rate": 0.01
  },
  "validation": {
    "cross_validation": true,
    "metrics": ["accuracy", "precision", "recall"]
  },
  "deployment": {
    "environment": "staging",
    "scaling": "auto",
    "monitoring": true
  }
}
```

### Environment Variables

```bash
PORT=3000
NODE_ENV=development
HAZELJS_LOG_LEVEL=info
```

## 📈 Monitoring & Observability

### Real-time Metrics
- Pipeline execution progress
- Model training accuracy
- Resource utilization
- Error rates and alerts

### Event Tracking
- Step completion events
- Error and failure events
- Performance degradation alerts
- Agent coordination events

### Health Checks
- Model availability
- Response time monitoring
- Resource usage tracking
- Automated failover

## 🚀 Production Deployment

### Docker Configuration

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
COPY hazeljs/ ./hazeljs/
RUN cd hazeljs && npm run build

COPY hazelml-pipeline-orchestrator/ ./
RUN npm install --production

EXPOSE 3000
CMD ["npm", "start"]
```

### Kubernetes Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hazelml-orchestrator
spec:
  replicas: 3
  selector:
    matchLabels:
      app: hazelml-orchestrator
  template:
    metadata:
      labels:
        app: hazelml-orchestrator
    spec:
      containers:
      - name: hazelml-orchestrator
        image: hazelml-orchestrator:latest
        ports:
        - containerPort: 3000
        env:
        - name: PORT
          value: "3000"
```

## 🎯 HazelJS Benefits

### 1. Intelligent Coordination
- **@Delegate decorators** for automatic agent coordination
- **Agent Registry** for dynamic agent discovery
- **Real-time communication** between agents

### 2. Type Safety
- **Full TypeScript** integration
- **HazelJS decorators** for compile-time validation
- **Interface-driven** development

### 3. Scalability
- **Horizontal scaling** with agent coordination
- **Load balancing** with HazelJS Core
- **Resource optimization** with intelligent algorithms

### 4. Observability
- **Built-in monitoring** with HazelJS
- **Event tracking** for pipeline debugging
- **Performance metrics** for optimization

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Add new agents or pipeline steps
4. Write tests for new functionality
5. Submit pull request

## 📄 License

MIT License - see LICENSE file for details

---

**Built with ❤️ using HazelJS Framework**
