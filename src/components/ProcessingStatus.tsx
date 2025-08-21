import React from 'react';
import { Loader, CheckCircle, AlertCircle, Zap, Brain, Database } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface ProcessingStep {
  id: string;
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
  description: string;
  icon: React.ComponentType<any>;
}

interface ProcessingStatusProps {
  isProcessing: boolean;
  currentStep?: string;
  progress?: number;
  error?: string;
}

export const ProcessingStatus: React.FC<ProcessingStatusProps> = ({
  isProcessing,
  currentStep,
  progress = 0,
  error
}) => {
  const steps: ProcessingStep[] = [
    {
      id: 'parse',
      name: 'Parse Data',
      status: progress > 0 ? 'completed' : 'pending',
      description: 'Analyzing file structure and format',
      icon: Database
    },
    {
      id: 'analyze',
      name: 'AI Analysis',
      status: progress > 25 ? (progress > 50 ? 'completed' : 'processing') : 'pending',
      description: 'Identifying patterns and data types',
      icon: Brain
    },
    {
      id: 'transform',
      name: 'Transform',
      status: progress > 50 ? (progress > 75 ? 'completed' : 'processing') : 'pending',
      description: 'Applying intelligent transformations',
      icon: Zap
    },
    {
      id: 'finalize',
      name: 'Finalize',
      status: progress >= 100 ? 'completed' : progress > 75 ? 'processing' : 'pending',
      description: 'Preparing final output',
      icon: CheckCircle
    }
  ];

  if (error) {
    return (
      <Card className="p-6 border-destructive/50 bg-destructive/5">
        <div className="flex items-center space-x-3">
          <AlertCircle className="w-6 h-6 text-destructive" />
          <div>
            <h3 className="font-semibold text-destructive">Processing Error</h3>
            <p className="text-sm text-muted-foreground mt-1">{error}</p>
          </div>
        </div>
      </Card>
    );
  }

  if (!isProcessing) {
    return null;
  }

  const getStepIcon = (step: ProcessingStep) => {
    const IconComponent = step.icon;
    
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'processing':
        return <Loader className="w-5 h-5 text-primary animate-spin" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-destructive" />;
      default:
        return <IconComponent className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStepStatus = (step: ProcessingStep) => {
    switch (step.status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-100 text-green-700">Complete</Badge>;
      case 'processing':
        return <Badge variant="default" className="bg-primary/20 text-primary">Processing</Badge>;
      case 'error':
        return <Badge variant="destructive">Error</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <Card className="p-6 bg-gradient-card">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <Brain className="w-5 h-5 mr-2 text-primary" />
            AI Processing Pipeline
          </h3>
          <Badge variant="outline" className="text-sm">
            {Math.round(progress)}% Complete
          </Badge>
        </div>

        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground text-center">
            Processing your data with AI intelligence...
          </p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center space-x-4 p-3 rounded-lg bg-background/50">
              <div className="flex-shrink-0">
                {getStepIcon(step)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{step.name}</h4>
                  {getStepStatus(step)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
              </div>

              {step.status === 'processing' && (
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center p-4 bg-primary/5 rounded-lg">
          <p className="text-sm text-muted-foreground">
            Our AI is analyzing your data structure, identifying patterns, and preparing optimal transformations.
            This usually takes 30-60 seconds.
          </p>
        </div>
      </div>
    </Card>
  );
};