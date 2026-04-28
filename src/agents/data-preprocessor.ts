import { Agent, Tool } from '../../hazeljs/packages/agent/src/index';
import { ProcessingMetadata, DataQuality, DataSource } from '../types/pipeline';

@Agent({ 
  name: 'data-preprocessor',
  description: 'Intelligent data preprocessing with HazelJS coordination'
})
export class DataPreprocessorAgent {
  public datasetsProcessed: number = 0;
  public totalSamplesProcessed: number = 0;

  @Tool({ 
    name: 'preprocessDataset',
    description: 'Cleans, transforms, and engineers features from raw dataset'
  })
  async preprocessDataset(dataSource: DataSource, config: any = {}): Promise<{
    processedData: any[];
    metadata: ProcessingMetadata;
    quality: DataQuality;
  }> {
    console.log(`🔧 HazelJS DataPreprocessor: Processing ${dataSource.type} dataset`);
    
    const startTime = Date.now();
    let rawData: any[] = [];

    // Smart data loading based on source type
    if (dataSource.type === 'file' && dataSource.path) {
      rawData = await this.loadFromFile(dataSource.path, dataSource.format);
    } else if (dataSource.type === 'api' && dataSource.connection) {
      rawData = await this.loadFromAPI(dataSource.connection);
    }

    // Intelligent preprocessing pipeline
    const processedData = await this.intelligentPreprocessing(rawData, config);
    
    const processingTime = Date.now() - startTime;
    const quality = await this.assessDataQuality(processedData);
    
    const metadata: ProcessingMetadata = {
      samples: processedData.length,
      features: processedData[0] ? Object.keys(processedData[0]).length : 0,
      processingTime,
      memoryUsage: process.memoryUsage().heapUsed / 1024 / 1024, // MB
      quality
    };

    this.datasetsProcessed++;
    this.totalSamplesProcessed += processedData.length;

    console.log(`✅ HazelJS DataPreprocessor: Processed ${processedData.length} samples in ${processingTime}ms`);

    return {
      processedData,
      metadata,
      quality
    };
  }

  @Tool({ 
    name: 'engineerFeatures',
    description: 'Creates intelligent features from existing data'
  })
  async engineerFeatures(data: any[], config: any = {}): Promise<{
    features: any[];
    featureImportance: Record<string, number>;
  }> {
    console.log('🧠 HazelJS DataPreprocessor: Engineering intelligent features');
    
    const features = data.map(record => {
      const engineered = { ...record };
      
      // Smart feature engineering based on data types
      if (config.numericFeatures) {
        config.numericFeatures.forEach((feature: string) => {
          if (record[feature] !== undefined && !isNaN(record[feature])) {
            // Log transforms, scaling, binning
            engineered[`${feature}_log`] = Math.log1p(Math.abs(record[feature]));
            engineered[`${feature}_scaled`] = record[feature] / 100; // Simple scaling
            engineered[`${feature}_binned`] = Math.floor(record[feature] / 10) * 10;
          }
        });
      }

      if (config.categoricalFeatures) {
        config.categoricalFeatures.forEach((feature: string) => {
          if (record[feature] !== undefined) {
            // One-hot encoding
            engineered[`${feature}_${record[feature]}`] = 1;
          }
        });
      }

      // Interaction features (smart combinations)
      if (config.interactionFeatures) {
        config.interactionFeatures.forEach(([feat1, feat2]: string[]) => {
          if (record[feat1] !== undefined && record[feat2] !== undefined) {
            engineered[`${feat1}_x_${feat2}`] = record[feat1] * record[feat2];
          }
        });
      }

      return engineered;
    });

    // Calculate feature importance (simplified)
    const featureImportance = this.calculateFeatureImportance(features, data);

    console.log(`🎯 HazelJS DataPreprocessor: Created ${Object.keys(features[0]).length} features`);

    return {
      features,
      featureImportance
    };
  }

  private async loadFromFile(path: string, format: string): Promise<any[]> {
    // Simulate file loading - in real implementation, use fs, csv-parser, etc.
    console.log(`📁 Loading data from ${path} (${format} format)`);
    
    // Mock data for demonstration
    return [
      { id: 1, feature1: 100, feature2: 'A', feature3: 50, target: 1 },
      { id: 2, feature1: 200, feature2: 'B', feature3: 75, target: 0 },
      { id: 3, feature1: 150, feature2: 'A', feature3: 60, target: 1 },
      { id: 4, feature1: 300, feature2: 'C', feature3: 90, target: 0 },
      { id: 5, feature1: 120, feature2: 'B', feature3: 55, target: 1 }
    ];
  }

  private async loadFromAPI(connection: string): Promise<any[]> {
    // Simulate API data loading
    console.log(`🌐 Loading data from API: ${connection}`);
    
    // Mock API response
    return [
      { id: 1, feature1: 100, feature2: 'A', feature3: 50, target: 1 },
      { id: 2, feature1: 200, feature2: 'B', feature3: 75, target: 0 }
    ];
  }

  private async intelligentPreprocessing(data: any[], config: any): Promise<any[]> {
    console.log('🤖 Applying intelligent preprocessing algorithms');
    
    let processed = [...data];

    // Smart outlier detection and removal
    processed = this.removeOutliers(processed);

    // Intelligent missing value handling
    processed = this.handleMissingValues(processed, config);

    // Smart data type detection and conversion
    processed = this.convertDataTypes(processed);

    // Intelligent normalization
    processed = this.normalizeData(processed, config);

    return processed;
  }

  private removeOutliers(data: any[]): any[] {
    console.log('🎯 Removing outliers using IQR method');
    
    // Simplified outlier removal using IQR
    const numericFields = Object.keys(data[0]).filter(key => typeof data[0][key] === 'number');
    
    return data.filter(record => {
      return numericFields.every(field => {
        const values = data.map(r => r[field]).filter(v => !isNaN(v));
        const q1 = this.percentile(values, 25);
        const q3 = this.percentile(values, 75);
        const iqr = q3 - q1;
        const lower = q1 - 1.5 * iqr;
        const upper = q3 + 1.5 * iqr;
        
        return record[field] >= lower && record[field] <= upper;
      });
    });
  }

  private handleMissingValues(data: any[], config: any): any[] {
    console.log('🔧 Handling missing values intelligently');
    
    return data.map(record => {
      const processed = { ...record };
      
      Object.keys(processed).forEach(key => {
        if (processed[key] === null || processed[key] === undefined) {
          // Smart imputation based on data type and distribution
          const values = data.map(r => r[key]).filter(v => v !== null && v !== undefined);
          
          if (typeof values[0] === 'number') {
            // Mean imputation for numeric
            processed[key] = values.reduce((a, b) => a + b, 0) / values.length;
          } else {
            // Mode imputation for categorical
            processed[key] = this.mode(values);
          }
        }
      });
      
      return processed;
    });
  }

  private convertDataTypes(data: any[]): any[] {
    console.log('🔄 Converting data types intelligently');
    
    return data.map(record => {
      const converted = { ...record };
      
      Object.keys(converted).forEach(key => {
        const value = converted[key];
        
        // Smart type inference
        if (typeof value === 'string') {
          // Try to convert to number
          const numValue = parseFloat(value);
          if (!isNaN(numValue)) {
            converted[key] = numValue;
          }
          // Try to convert to date
          else if (!isNaN(Date.parse(value))) {
            converted[key] = new Date(value);
          }
        }
      });
      
      return converted;
    });
  }

  private normalizeData(data: any[], config: any): any[] {
    console.log('⚖️ Normalizing data');
    
    const numericFields = Object.keys(data[0]).filter(key => typeof data[0][key] === 'number');
    
    return data.map(record => {
      const normalized = { ...record };
      
      numericFields.forEach(field => {
        const values = data.map(r => r[field]).filter(v => !isNaN(v));
        const min = Math.min(...values);
        const max = Math.max(...values);
        
        // Min-max normalization
        if (max !== min) {
          normalized[field] = (record[field] - min) / (max - min);
        }
      });
      
      return normalized;
    });
  }

  private async assessDataQuality(data: any[]): Promise<DataQuality> {
    console.log('📊 Assessing data quality');
    
    const totalRecords = data.length;
    const fields = Object.keys(data[0] || {});
    
    // Completeness
    const missingValues = fields.reduce((acc, field) => {
      const missing = data.filter(record => 
        record[field] === null || record[field] === undefined || record[field] === ''
      ).length;
      return acc + missing;
    }, 0);
    const completeness = ((totalRecords * fields.length - missingValues) / (totalRecords * fields.length)) * 100;

    // Consistency
    const inconsistencies = fields.reduce((acc, field) => {
      const uniqueTypes = new Set(data.map(record => typeof record[field]));
      return acc + (uniqueTypes.size > 1 ? 1 : 0);
    }, 0);
    const consistency = ((fields.length - inconsistencies) / fields.length) * 100;

    // Validity
    const invalidRecords = data.filter(record => {
      return fields.some(field => {
        const value = record[field];
        return value !== null && value !== undefined && 
          (typeof value === 'number' && isNaN(value)) ||
          (typeof value === 'string' && value.trim() === '');
      });
    }).length;
    const validity = ((totalRecords - invalidRecords) / totalRecords) * 100;

    // Duplicates
    const uniqueRecords = new Set(data.map(record => JSON.stringify(record)));
    const duplicates = totalRecords - uniqueRecords.size;

    // Outliers (simplified)
    const outliers = this.detectOutliersCount(data);

    return {
      completeness,
      consistency,
      validity,
      duplicates,
      outliers
    };
  }

  private detectOutliersCount(data: any[]): number {
    const numericFields = Object.keys(data[0]).filter(key => typeof data[0][key] === 'number');
    let totalOutliers = 0;

    numericFields.forEach(field => {
      const values = data.map(r => r[field]).filter(v => !isNaN(v));
      const q1 = this.percentile(values, 25);
      const q3 = this.percentile(values, 75);
      const iqr = q3 - q1;
      const lower = q1 - 1.5 * iqr;
      const upper = q3 + 1.5 * iqr;
      
      const outliers = values.filter(v => v < lower || v > upper).length;
      totalOutliers += outliers;
    });

    return totalOutliers;
  }

  private calculateFeatureImportance(features: any[], originalData: any[]): Record<string, number> {
    // Simplified feature importance calculation
    const featureNames = Object.keys(features[0]);
    const importance: Record<string, number> = {};
    
    featureNames.forEach(feature => {
      // Simple correlation-based importance (in real implementation, use more sophisticated methods)
      const correlation = this.calculateCorrelation(
        features.map(f => f[feature]),
        originalData.map(d => d.target || 0)
      );
      importance[feature] = Math.abs(correlation);
    });

    return importance;
  }

  private calculateCorrelation(x: number[], y: number[]): number {
    const n = Math.min(x.length, y.length);
    const sumX = x.slice(0, n).reduce((a, b) => a + b, 0);
    const sumY = y.slice(0, n).reduce((a, b) => a + b, 0);
    const sumXY = x.slice(0, n).reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumX2 = x.slice(0, n).reduce((sum, xi) => sum + xi * xi, 0);
    const sumY2 = y.slice(0, n).reduce((sum, yi) => sum + yi * yi, 0);

    const numerator = n * sumXY - sumX * sumY;
    const denominator = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));

    return denominator === 0 ? 0 : numerator / denominator;
  }

  private percentile(values: number[], p: number): number {
    const sorted = [...values].sort((a, b) => a - b);
    const index = (p / 100) * (sorted.length - 1);
    const lower = Math.floor(index);
    const upper = Math.ceil(index);
    
    if (lower === upper) {
      return sorted[lower];
    }
    
    const weight = index - lower;
    return sorted[lower] * (1 - weight) + sorted[upper] * weight;
  }

  private mode(values: any[]): any {
    const frequency: Record<string, number> = {};
    values.forEach(value => {
      frequency[value] = (frequency[value] || 0) + 1;
    });
    
    return Object.keys(frequency).reduce((a, b) => 
      frequency[a] > frequency[b] ? a : b
    );
  }
}
