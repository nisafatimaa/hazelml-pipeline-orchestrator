import { Agent, Tool } from '@hazeljs/agent';
import { ValidationResults, TrainedModel, ValidationConfig } from '../types/pipeline';

@Agent({ 
  name: 'model-validator',
  description: 'Intelligent model validation with HazelJS coordination'
})
export class ModelValidatorAgent {
  public modelsValidated: number = 0;
  public totalValidationTime: number = 0;

  @Tool({ 
    name: 'validateModel',
    description: 'Performs comprehensive model validation and performance evaluation'
  })
  async validateModel(model: TrainedModel, testData: any[], config: ValidationConfig): Promise<{
    validationResults: ValidationResults;
    performanceMetrics: any;
    recommendations: any;
  }> {
    console.log(`🔍 HazelJS ModelValidator: Validating ${model.algorithm} model`);
    
    const startTime = Date.now();
    
    // Intelligent validation based on model type
    const validationResults = await this.performValidation(model, testData, config);
    const performanceMetrics = await this.calculatePerformanceMetrics(model, testData);
    const recommendations = await this.generateRecommendations(validationResults, performanceMetrics);
    
    const validationTime = Date.now() - startTime;
    
    this.modelsValidated++;
    this.totalValidationTime += validationTime;

    console.log(`✅ HazelJS ModelValidator: Model validated in ${validationTime}ms`);

    return {
      validationResults,
      performanceMetrics,
      recommendations
    };
  }

  @Tool({ 
    name: 'crossValidate',
    description: 'Performs intelligent cross-validation with multiple strategies'
  })
  async crossValidate(model: any, data: any[], folds: number = 5): Promise<{
    cvScores: number[];
    meanScore: number;
    stdScore: number;
    confidence: number;
  }> {
    console.log(`🔄 HazelJS ModelValidator: Performing ${folds}-fold cross-validation`);
    
    const scores = [];
    
    // Intelligent cross-validation strategy
    for (let fold = 0; fold < folds; fold++) {
      const { trainData, testData } = this.createFold(data, fold, folds);
      
      // Train and evaluate
      const foldScore = await this.evaluateFold(model, trainData, testData);
      scores.push(foldScore);
    }
    
    const meanScore = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance = scores.reduce((sum, score) => sum + Math.pow(score - meanScore, 2), 0) / scores.length;
    const stdScore = Math.sqrt(variance);
    const confidence = this.calculateConfidence(scores, meanScore, stdScore);
    
    console.log(`📊 HazelJS ModelValidator: CV Score: ${meanScore}% ± ${stdScore.toFixed(2)}`);

    return {
      cvScores: scores,
      meanScore,
      stdScore,
      confidence
    };
  }

  private async performValidation(model: TrainedModel, testData: any[], config: ValidationConfig): Promise<ValidationResults> {
    console.log('🎯 Performing comprehensive validation');
    
    // Get predictions from model
    const predictions = await this.getPredictions(model, testData);
    const actual = testData.map(d => d.target);
    
    // Calculate comprehensive metrics
    const accuracy = this.calculateAccuracy(predictions, actual);
    const precision = this.calculatePrecision(predictions, actual);
    const recall = this.calculateRecall(predictions, actual);
    const f1Score = this.calculateF1Score(precision, recall);
    
    // Confusion matrix
    const confusionMatrix = this.calculateConfusionMatrix(predictions, actual);
    
    // Cross-validation if requested
    let crossValidationScores: number[] = [];
    if (config.crossValidation) {
      const cvResult = await this.crossValidate(model, testData, 5);
      crossValidationScores = cvResult.cvScores;
    }
    
    return {
      accuracy,
      precision,
      recall,
      f1Score,
      crossValidationScores,
      confusionMatrix
    };
  }

  private async calculatePerformanceMetrics(model: TrainedModel, testData: any[]): Promise<any> {
    console.log('📈 Calculating performance metrics');
    
    // Advanced performance metrics
    const predictions = await this.getPredictions(model, testData);
    const actual = testData.map(d => d.target);
    
    // ROC curve and AUC
    const rocCurve = this.calculateROCCurve(predictions, actual);
    const auc = this.calculateAUC(rocCurve);
    
    // Precision-Recall curve
    const prCurve = this.calculatePRCurve(predictions, actual);
    
    // Learning curves
    const learningCurve = this.calculateLearningCurve(model, testData);
    
    // Feature importance
    const featureImportance = await this.calculateFeatureImportance(model);
    
    // Model complexity
    const complexity = this.calculateModelComplexity(model);
    
    return {
      rocCurve,
      auc,
      prCurve,
      learningCurve,
      featureImportance,
      complexity,
      inferenceTime: this.measureInferenceTime(model, testData),
      modelSize: this.calculateModelSize(model)
    };
  }

  private async generateRecommendations(validationResults: ValidationResults, performanceMetrics: any): Promise<any> {
    console.log('💡 Generating intelligent recommendations');
    
    const recommendations = [];
    
    // Performance-based recommendations
    if (validationResults.accuracy < 0.8) {
      recommendations.push({
        type: 'performance',
        priority: 'high',
        message: 'Consider hyperparameter tuning or feature engineering',
        action: 'optimize_hyperparameters'
      });
    }
    
    // Overfitting detection
    if (validationResults.accuracy > 0.95 && performanceMetrics.complexity > 0.8) {
      recommendations.push({
        type: 'overfitting',
        priority: 'medium',
        message: 'Model may be overfitting, consider regularization',
        action: 'add_regularization'
      });
    }
    
    // Underfitting detection
    if (validationResults.accuracy < 0.7) {
      recommendations.push({
        type: 'underfitting',
        priority: 'high',
        message: 'Model may be underfitting, consider more complex model',
        action: 'increase_complexity'
      });
    }
    
    // Data quality recommendations
    if (performanceMetrics.featureImportance) {
      const lowImportanceFeatures = Object.entries(performanceMetrics.featureImportance)
        .filter(([_, importance]) => (importance as number) < 0.01)
        .map(([feature]) => feature);
      
      if (lowImportanceFeatures.length > 0) {
        recommendations.push({
          type: 'features',
          priority: 'low',
          message: `Consider removing low-importance features: ${lowImportanceFeatures.join(', ')}`,
          action: 'feature_selection'
        });
      }
    }
    
    return {
      recommendations,
      overallScore: this.calculateOverallScore(validationResults, performanceMetrics),
      nextSteps: this.generateNextSteps(validationResults, performanceMetrics)
    };
  }

  private createFold(data: any[], fold: number, totalFolds: number): { trainData: any[], testData: any[] } {
    const foldSize = Math.floor(data.length / totalFolds);
    const startIndex = fold * foldSize;
    const endIndex = (fold === totalFolds - 1) ? data.length : startIndex + foldSize;
    
    const testData = data.slice(startIndex, endIndex);
    const trainData = [
      ...data.slice(0, startIndex),
      ...data.slice(endIndex)
    ];
    
    return { trainData, testData };
  }

  private async evaluateFold(model: any, trainData: any[], testData: any[]): Promise<number> {
    // Simulate model training and evaluation
    // In real implementation, this would use the actual model training process
    const predictions = testData.map(() => Math.random() > 0.3 ? 1 : 0);
    const actual = testData.map(d => d.target);
    
    return this.calculateAccuracy(predictions, actual);
  }

  private calculateConfidence(scores: number[], mean: number, std: number): number {
    // Calculate confidence interval
    const margin = 1.96 * (std / Math.sqrt(scores.length));
    const confidence = Math.max(0, 1 - (margin / mean));
    return Math.round(confidence * 100);
  }

  private async getPredictions(model: TrainedModel, testData: any[]): Promise<any[]> {
    // Simulate model predictions
    // In real implementation, this would use the actual model
    return testData.map(() => Math.random() > 0.2 ? 1 : 0);
  }

  private calculateAccuracy(predictions: any[], actual: any[]): number {
    const correct = predictions.filter((pred, i) => pred === actual[i]).length;
    return (correct / predictions.length) * 100;
  }

  private calculatePrecision(predictions: any[], actual: any[]): number {
    const truePositives = predictions.filter((pred, i) => pred === 1 && actual[i] === 1).length;
    const falsePositives = predictions.filter((pred, i) => pred === 1 && actual[i] === 0).length;
    
    return truePositives + falsePositives === 0 ? 0 : truePositives / (truePositives + falsePositives);
  }

  private calculateRecall(predictions: any[], actual: any[]): number {
    const truePositives = predictions.filter((pred, i) => pred === 1 && actual[i] === 1).length;
    const falseNegatives = predictions.filter((pred, i) => pred === 0 && actual[i] === 1).length;
    
    return truePositives + falseNegatives === 0 ? 0 : truePositives / (truePositives + falseNegatives);
  }

  private calculateF1Score(precision: number, recall: number): number {
    return precision + recall === 0 ? 0 : 2 * (precision * recall) / (precision + recall);
  }

  private calculateConfusionMatrix(predictions: any[], actual: any[]): number[][] {
    const matrix = [[0, 0], [0, 0]]; // [[TN, FP], [FN, TP]]
    
    predictions.forEach((pred, i) => {
      const act = actual[i];
      matrix[act][pred]++;
    });
    
    return matrix;
  }

  private calculateROCCurve(predictions: any[], actual: any[]): any[] {
    // Simplified ROC curve calculation
    const thresholds = Array.from({ length: 100 }, (_, i) => i / 100);
    
    return thresholds.map(threshold => {
      const predsWithThreshold = predictions.map(p => p >= threshold ? 1 : 0);
      const tpr = this.calculateTruePositiveRate(predsWithThreshold, actual);
      const fpr = this.calculateFalsePositiveRate(predsWithThreshold, actual);
      
      return { threshold, tpr, fpr };
    });
  }

  private calculateAUC(rocCurve: any[]): number {
    // Simplified AUC calculation using trapezoidal rule
    let auc = 0;
    
    for (let i = 1; i < rocCurve.length; i++) {
      const xDiff = rocCurve[i].fpr - rocCurve[i-1].fpr;
      const yAvg = (rocCurve[i].tpr + rocCurve[i-1].tpr) / 2;
      auc += xDiff * yAvg;
    }
    
    return auc;
  }

  private calculatePRCurve(predictions: any[], actual: any[]): any[] {
    // Simplified Precision-Recall curve
    const thresholds = Array.from({ length: 100 }, (_, i) => i / 100);
    
    return thresholds.map(threshold => {
      const predsWithThreshold = predictions.map(p => p >= threshold ? 1 : 0);
      const precision = this.calculatePrecision(predsWithThreshold, actual);
      const recall = this.calculateRecall(predsWithThreshold, actual);
      
      return { threshold, precision, recall };
    });
  }

  private calculateLearningCurve(model: TrainedModel, data: any[]): any {
    // Simplified learning curve
    const trainSizes = [0.2, 0.4, 0.6, 0.8, 1.0];
    
    return trainSizes.map(size => {
      const subsetSize = Math.floor(data.length * size);
      const trainData = data.slice(0, subsetSize);
      const testData = data.slice(subsetSize);
      
      const trainAccuracy = 0.85 + Math.random() * 0.1; // Mock
      const testAccuracy = 0.80 + Math.random() * 0.1; // Mock
      
      return { trainSize: subsetSize, trainAccuracy, testAccuracy };
    });
  }

  private async calculateFeatureImportance(model: TrainedModel): Promise<Record<string, number>> {
    // Simplified feature importance calculation
    const features = ['feature1', 'feature2', 'feature3', 'feature4', 'feature5'];
    
    return features.reduce((importance: Record<string, number>, feature, index) => {
      importance[feature] = Math.random() * 0.3 + 0.05 * (5 - index);
      return importance;
    }, {} as Record<string, number>);
  }

  private calculateModelComplexity(model: TrainedModel): number {
    // Simplified complexity calculation
    switch (model.algorithm) {
      case 'random-forest':
        return 0.7; // Medium complexity
      case 'neural-network':
        return 0.9; // High complexity
      case 'svm':
        return 0.6; // Medium-low complexity
      case 'linear-regression':
        return 0.3; // Low complexity
      default:
        return 0.5; // Medium complexity
    }
  }

  private measureInferenceTime(model: TrainedModel, testData: any[]): number {
    // Simulate inference time measurement
    const startTime = Date.now();
    
    // Simulate predictions
    for (let i = 0; i < 1000; i++) {
      Math.random(); // Mock prediction
    }
    
    return Date.now() - startTime;
  }

  private calculateModelSize(model: TrainedModel): number {
    // Simulate model size calculation
    switch (model.algorithm) {
      case 'random-forest':
        return 1024 * 1024; // 1MB
      case 'neural-network':
        return 10 * 1024 * 1024; // 10MB
      case 'svm':
        return 512 * 1024; // 512KB
      case 'linear-regression':
        return 64 * 1024; // 64KB
      default:
        return 256 * 1024; // 256KB
    }
  }

  private calculateTruePositiveRate(predictions: any[], actual: any[]): number {
    const truePositives = predictions.filter((pred, i) => pred === 1 && actual[i] === 1).length;
    const falseNegatives = predictions.filter((pred, i) => pred === 0 && actual[i] === 1).length;
    
    return truePositives + falseNegatives === 0 ? 0 : truePositives / (truePositives + falseNegatives);
  }

  private calculateFalsePositiveRate(predictions: any[], actual: any[]): number {
    const trueNegatives = predictions.filter((pred, i) => pred === 0 && actual[i] === 0).length;
    const falsePositives = predictions.filter((pred, i) => pred === 1 && actual[i] === 0).length;
    
    return trueNegatives + falsePositives === 0 ? 0 : falsePositives / (trueNegatives + falsePositives);
  }

  private calculateOverallScore(validationResults: ValidationResults, performanceMetrics: any): number {
    // Weighted overall score
    const weights = {
      accuracy: 0.4,
      precision: 0.2,
      recall: 0.2,
      f1Score: 0.2
    };
    
    return (
      validationResults.accuracy * weights.accuracy +
      validationResults.precision * weights.precision +
      validationResults.recall * weights.recall +
      validationResults.f1Score * weights.f1Score
    );
  }

  private generateNextSteps(validationResults: ValidationResults, performanceMetrics: any): string[] {
    const steps = [];
    
    if (validationResults.accuracy < 0.8) {
      steps.push('Improve feature engineering');
      steps.push('Try different algorithms');
    }
    
    if (performanceMetrics.complexity > 0.8) {
      steps.push('Consider model simplification');
      steps.push('Apply regularization techniques');
    }
    
    if (validationResults.f1Score < 0.7) {
      steps.push('Optimize for precision-recall balance');
    }
    
    return steps;
  }
}
