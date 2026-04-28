export interface PipelineConfig {
  id: string;
  name: string;
  description: string;
  steps: PipelineStep[];
  data: DataSource;
  training: TrainingConfig;
  validation: ValidationConfig;
  deployment: DeploymentConfig;
}

export interface PipelineStep {
  id: string;
  name: string;
  agent: string;
  config: Record<string, any>;
  dependencies: string[];
}

export interface DataSource {
  type: 'file' | 'database' | 'api' | 'stream';
  path?: string;
  connection?: string;
  format: 'csv' | 'json' | 'parquet';
}

export interface TrainingConfig {
  algorithm: 'random-forest' | 'svm' | 'neural-network' | 'linear-regression' | 'k-means';
  hyperparameters: Record<string, any>;
  crossValidation: boolean;
  testSplit: number;
}

export interface ValidationConfig {
  metrics: string[];
  crossValidation: boolean;
  testSet: boolean;
}

export interface DeploymentConfig {
  environment: 'development' | 'staging' | 'production';
  scaling: 'single' | 'multi' | 'auto';
  monitoring: boolean;
}

export interface PipelineStatus {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'paused';
  currentStep?: string;
  progress: number;
  startTime: Date;
  endTime?: Date;
  errors: string[];
}

export interface PipelineResults {
  pipelineId: string;
  status: string;
  model: TrainedModel;
  metrics: PerformanceMetrics;
  artifacts: ModelArtifacts;
}

export interface TrainedModel {
  id: string;
  name: string;
  algorithm: string;
  version: string;
  accuracy?: number;
  path: string;
  metadata: Record<string, any>;
}

export interface PerformanceMetrics {
  accuracy?: number;
  precision?: number;
  recall?: number;
  f1Score?: number;
  mse?: number;
  r2Score?: number;
  trainingTime: number;
  inferenceTime: number;
}

export interface ModelArtifacts {
  modelPath: string;
  configPath: string;
  logsPath: string;
  metricsPath: string;
  plotsPath?: string;
}

export interface ProcessingMetadata {
  samples: number;
  features: number;
  processingTime: number;
  memoryUsage: number;
  quality: DataQuality;
}

export interface DataQuality {
  completeness: number;
  consistency: number;
  validity: number;
  duplicates: number;
  outliers: number;
}

export interface TrainingMetrics {
  accuracy: number;
  loss: number;
  epochs: number;
  trainingTime: number;
  hyperparameters: Record<string, any>;
}

export interface ValidationResults {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  crossValidationScores: number[];
  confusionMatrix?: number[][];
}

export interface ModelRecommendations {
  algorithm: string;
  hyperparameters: Record<string, any>;
  improvements: string[];
  confidence: number;
}

export interface DeploymentStatus {
  deploymentId: string;
  status: 'pending' | 'deploying' | 'deployed' | 'failed';
  endpoint: string;
  replicas: number;
  health: 'healthy' | 'degraded' | 'unhealthy';
  deploymentTime: Date;
}

export interface RealTimeMetrics {
  timestamp: Date;
  requestsPerSecond: number;
  averageLatency: number;
  errorRate: number;
  cpuUsage: number;
  memoryUsage: number;
  gpuUsage?: number;
}

export interface PerformanceAlerts {
  type: 'latency' | 'error_rate' | 'resource_usage' | 'model_drift';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  timestamp: Date;
  threshold: number;
  currentValue: number;
}

export interface MonitoringRecommendations {
  action: 'scale_up' | 'scale_down' | 'retrain' | 'rollback' | 'investigate';
  reason: string;
  priority: 'low' | 'medium' | 'high';
  estimatedImpact: string;
}
