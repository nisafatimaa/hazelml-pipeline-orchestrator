import { AgentRegistry, Agent, Delegate } from '../../hazeljs/packages/agent/src/index';
import { PipelineConfig, PipelineStatus, PipelineResults } from '../types/pipeline';
import { DataPreprocessorAgent } from '../agents/data-preprocessor';
import { ModelTrainerAgent } from '../agents/model-trainer';
import { ModelValidatorAgent } from '../agents/model-validator';
import { DeploymentAgent } from '../agents/deployment-agent';

@Agent({ 
  name: 'pipeline-orchestrator',
  description: 'Intelligent ML pipeline orchestration with HazelJS coordination'
})
export class PipelineOrchestrator {
  private eventHistory: any[] = [];
  public pipelines: Map<string, PipelineConfig> = new Map();
  public pipelineStatuses: Map<string, PipelineStatus> = new Map();
  private stepResults: any = {};

  constructor(private registry: AgentRegistry) {
    this.registerAgents();
  }

  private registerAgents(): void {
    console.log('🔧 HazelJS PipelineOrchestrator: Registering agents');
    
    // Register all pipeline agents with HazelJS
    this.registry.register(DataPreprocessorAgent);
    this.registry.register(ModelTrainerAgent);
    this.registry.register(ModelValidatorAgent);
    this.registry.register(DeploymentAgent);

    // Register agent instances
    this.registry.registerInstance('data-preprocessor', new DataPreprocessorAgent());
    this.registry.registerInstance('model-trainer', new ModelTrainerAgent());
    this.registry.registerInstance('model-validator', new ModelValidatorAgent());
    this.registry.registerInstance('deployment-agent', new DeploymentAgent());

    console.log('✅ HazelJS PipelineOrchestrator: All agents registered');
  }

  @Delegate({ 
    agent: 'data-preprocessor',
    description: 'Delegate data preprocessing to specialized agent',
    inputField: 'dataSource'
  })
  async preprocessData(dataSource: any, config: any): Promise<any> {
    console.log('🔄 HazelJS PipelineOrchestrator: Delegating to DataPreprocessorAgent');
    
    const preprocessor = this.registry.getInstance('data-preprocessor') as DataPreprocessorAgent;
    const result = await preprocessor.preprocessDataset(dataSource, config);
    this.stepResults['preprocessedData'] = result;
    return result;
  }

  @Delegate({ 
    agent: 'model-trainer',
    description: 'Delegate model training to specialized agent',
    inputField: 'processedData'
  })
  async trainModel(processedData: any, trainingConfig: any): Promise<any> {
    console.log('🤖 HazelJS PipelineOrchestrator: Delegating to ModelTrainerAgent');
    
    const trainer = this.registry.getInstance('model-trainer') as ModelTrainerAgent;
    const result = await trainer.trainModel(processedData, trainingConfig);
    this.stepResults['model'] = result;
    return result;
  }

  @Delegate({ 
    agent: 'model-validator',
    description: 'Delegate model validation to specialized agent',
    inputField: 'model'
  })
  async validateModel(model: any, testData: any, validationConfig: any): Promise<any> {
    console.log('🔍 HazelJS PipelineOrchestrator: Delegating to ModelValidatorAgent');
    
    const validator = this.registry.getInstance('model-validator') as ModelValidatorAgent;
    const result = await validator.validateModel(model, testData, validationConfig);
    this.stepResults['validation'] = result;
    return result;
  }

  @Delegate({ 
    agent: 'deployment-agent',
    description: 'Delegate model deployment to specialized agent',
    inputField: 'model'
  })
  async deployModel(model: any, deploymentConfig: any): Promise<any> {
    console.log('🚀 HazelJS PipelineOrchestrator: Delegating to DeploymentAgent');
    
    const deployment = this.registry.getInstance('deployment-agent') as DeploymentAgent;
    const result = await deployment.deployModel(model, deploymentConfig);
    this.stepResults['deployment'] = result;
    return result;
  }

  async executePipeline(pipelineConfig: PipelineConfig): Promise<PipelineResults> {
    console.log(`🚀 HazelJS PipelineOrchestrator: Executing pipeline ${pipelineConfig.id}`);
    
    const pipelineId = pipelineConfig.id;
    const startTime = new Date();
    this.stepResults = {};
    
    // Initialize pipeline status
    const status: PipelineStatus = {
      id: pipelineId,
      status: 'running',
      progress: 0,
      startTime,
      errors: []
    };
    
    this.pipelineStatuses.set(pipelineId, status);
    this.pipelines.set(pipelineId, pipelineConfig);

    try {
      // Execute pipeline steps using HazelJS delegation
      const results = await this.executePipelineSteps(pipelineConfig);
      
      // Update final status
      const finalStatus: PipelineStatus = {
        id: pipelineId,
        status: 'completed',
        progress: 100,
        startTime,
        endTime: new Date(),
        errors: []
      };
      
      this.pipelineStatuses.set(pipelineId, finalStatus);

      console.log(`✅ HazelJS PipelineOrchestrator: Pipeline ${pipelineId} completed successfully`);

      return {
        pipelineId,
        status: 'completed',
        model: results.model,
        metrics: results.validation?.metrics || {},
        artifacts: results.deployment?.artifacts || {}
      };

    } catch (error) {
      console.error(`❌ HazelJS PipelineOrchestrator: Pipeline ${pipelineId} failed:`, error);
      
      const errorStatus: PipelineStatus = {
        id: pipelineId,
        status: 'failed',
        progress: 0,
        startTime,
        endTime: new Date(),
        errors: [error instanceof Error ? error.message : String(error)]
      };
      
      this.pipelineStatuses.set(pipelineId, errorStatus);

      throw error;
    }
  }

  private async executePipelineSteps(pipelineConfig: PipelineConfig): Promise<any> {
    console.log('📋 HazelJS PipelineOrchestrator: Executing pipeline steps');
    
    const totalSteps = pipelineConfig.steps.length;
    let currentProgress = 0;
    
    for (const step of pipelineConfig.steps) {
      console.log(`🔄 Executing step: ${step.name} (${step.id})`);
      
      // Update progress
      currentProgress = Math.round(((pipelineConfig.steps.indexOf(step)) / totalSteps) * 100);
      const currentStatus = this.pipelineStatuses.get(pipelineConfig.id);
      if (currentStatus) {
        currentStatus.progress = currentProgress;
        this.pipelineStatuses.set(pipelineConfig.id, currentStatus);
      }
      
      try {
        switch (step.id) {
          case 'preprocess':
            await this.preprocessData(pipelineConfig.data, step.config);
            break;
          case 'train':
            const preprocessedResult = this.stepResults.preprocessedData;
            const processedData = preprocessedResult?.processedData || preprocessedResult;
            await this.trainModel(processedData, pipelineConfig.training);
            break;
          case 'validate':
            const preprocessedDataForValidation = this.stepResults.preprocessedData?.processedData || this.stepResults.preprocessedData;
            await this.validateModel(this.stepResults.model, preprocessedDataForValidation, pipelineConfig.validation);
            break;
          case 'deploy':
            await this.deployModel(this.stepResults.model, pipelineConfig.deployment);
            break;
          default:
            throw new Error(`Unknown step: ${step.id}`);
        }
        
        console.log(`✅ Step completed: ${step.name}`);
        this.logPipelineEvent(pipelineConfig.id, 'step_completed', { stepId: step.id, stepName: step.name });
        
      } catch (stepError) {
        console.error(`❌ Step failed: ${step.name}`, stepError);
        this.logPipelineEvent(pipelineConfig.id, 'step_failed', { stepId: step.id, stepName: step.name, error: stepError });
        throw new Error(`Pipeline step '${step.name}' failed: ${stepError}`);
      }
    }
    
    return this.stepResults;
  }

  async getPipelineStatus(pipelineId: string): Promise<PipelineStatus | null> {
    return this.pipelineStatuses.get(pipelineId) || null;
  }

  async getAllPipelineStatuses(): Promise<PipelineStatus[]> {
    return Array.from(this.pipelineStatuses.values());
  }

  async getPipelineConfig(pipelineId: string): Promise<PipelineConfig | null> {
    return this.pipelines.get(pipelineId) || null;
  }

  async getAllPipelineConfigs(): Promise<PipelineConfig[]> {
    return Array.from(this.pipelines.values());
  }

  async storePipelineConfig(config: PipelineConfig): Promise<void> {
    this.pipelines.set(config.id, config);
    console.log('🔍 DEBUG: Pipeline stored in orchestrator:', config.id);
  }

  async cancelPipeline(pipelineId: string): Promise<boolean> {
    console.log(`🛑 HazelJS PipelineOrchestrator: Canceling pipeline ${pipelineId}`);
    
    const status = this.pipelineStatuses.get(pipelineId);
    if (status && (status.status === 'running' || status.status === 'pending')) {
      status.status = 'paused';
      this.pipelineStatuses.set(pipelineId, status);
      
      this.logPipelineEvent(pipelineId, 'pipeline_cancelled', {
        reason: 'User requested cancellation',
        timestamp: new Date().toISOString()
      });
      
      return true;
    }
    
    return false;
  }

  async retryPipeline(pipelineId: string): Promise<boolean> {
    console.log(`🔄 HazelJS PipelineOrchestrator: Retrying pipeline ${pipelineId}`);
    
    const config = this.pipelines.get(pipelineId);
    if (!config) {
      console.error(`❌ Pipeline ${pipelineId} not found for retry`);
      return false;
    }
    
    const status = this.pipelineStatuses.get(pipelineId);
    if (status && status.status === 'failed') {
      // Reset status and retry
      status.status = 'pending';
      status.progress = 0;
      status.errors = [];
      this.pipelineStatuses.set(pipelineId, status);
      
      // Execute pipeline again
      try {
        await this.executePipeline(config);
        return true;
      } catch (error) {
        console.error(`❌ Retry failed for pipeline ${pipelineId}:`, error);
        return false;
      }
    }
    
    return false;
  }

  private logPipelineEvent(pipelineId: string, eventType: string, metadata: any): void {
    const event = {
      pipelineId,
      eventType,
      timestamp: new Date().toISOString(),
      metadata
    };
    
    this.eventHistory.push(event);
    console.log(`📝 Pipeline Event: ${eventType} for ${pipelineId}`);
  }

  getEventHistory(pipelineId: string): any[] {
    return this.eventHistory.filter(event => event.pipelineId === pipelineId);
  }

  async getPipelineMetrics(pipelineId: string): Promise<any> {
    const status = this.pipelineStatuses.get(pipelineId);
    const config = this.pipelines.get(pipelineId);
    const events = this.getEventHistory(pipelineId);

    if (!status || !config) {
      return null;
    }

    return {
      pipelineId,
      status: status.status,
      progress: status.progress,
      startTime: status.startTime,
      endTime: status.endTime,
      duration: status.endTime ? status.endTime.getTime() - status.startTime.getTime() : null,
      steps: config.steps.length,
      completedSteps: events.filter(e => e.type === 'step_completed').length,
      failedSteps: events.filter(e => e.type === 'step_failed').length,
      errors: status.errors.length,
      agentPerformance: this.calculateAgentPerformance(events)
    };
  }

  private calculateAgentPerformance(events: any[]): any {
    const agentStats: any = {};

    events.forEach(event => {
      if (event.metadata && event.metadata.agent) {
        const agent = event.metadata.agent;
        
        if (!agentStats[agent]) {
          agentStats[agent] = {
            totalSteps: 0,
            completedSteps: 0,
            failedSteps: 0,
            totalDuration: 0,
            averageDuration: 0
          };
        }

        agentStats[agent].totalSteps++;
        
        if (event.type === 'step_completed') {
          agentStats[agent].completedSteps++;
          agentStats[agent].totalDuration += event.metadata.duration || 0;
        } else if (event.type === 'step_failed') {
          agentStats[agent].failedSteps++;
        }
      }
    });

    // Calculate averages
    Object.keys(agentStats).forEach(agent => {
      const stats = agentStats[agent];
      if (stats.completedSteps > 0) {
        stats.averageDuration = stats.totalDuration / stats.completedSteps;
      }
    });

    return agentStats;
  }
}
