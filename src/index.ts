console.log('🔍 DEBUG: Starting index.ts execution');

import { HazelApp, HazelModule, Controller, Injectable } from '@hazeljs/core';
import { AgentRegistry } from '@hazeljs/agent';
import { PipelineOrchestrator } from './orchestrator/pipeline-orchestrator';
import { PipelineConfig, PipelineStatus } from './types/pipeline';
import { PipelineController } from './controllers/pipeline.controller';

// Register PipelineOrchestrator as injectable
@Injectable({ scope: 'singleton' })
export class PipelineOrchestratorService extends PipelineOrchestrator {
  constructor() {
    // Create a new registry instance to avoid conflicts
    const registry = new AgentRegistry();
    super(registry);
  }
}

// Create HazelJS Application with proper module configuration
@HazelModule({
  controllers: [PipelineController],
  providers: [PipelineOrchestratorService]
})
export class AppModule {}

console.log('🔍 DEBUG: Creating HazelApp instance with HazelModule');
const hazelApp = new HazelApp(AppModule);
console.log('🔍 DEBUG: HazelApp instance created with controller support');

console.log('🚀 HazelML Pipeline Orchestrator initialized with controller-based routing');
console.log('🔍 HazelJS Agent Registry ready for intelligent coordination');

// Start HazelJS server (Pure HazelJS Core)
const PORT = parseInt(process.env.PORT || '3000');

console.log('🔍 DEBUG: About to start HazelJS server on port', PORT);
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
