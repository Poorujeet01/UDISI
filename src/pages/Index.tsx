import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BackButton } from '@/components/BackButton';
import { DataUpload } from '@/components/DataUpload';
import { DataPreview } from '@/components/DataPreview';
import { ProcessingStatus } from '@/components/ProcessingStatus';
import { HeroSection } from '@/components/HeroSection';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

interface ProcessedData {
  fileName: string;
  data: any[];
  originalSize: number;
}

const Index = () => {
  const [processedData, setProcessedData] = useState<ProcessedData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [processingError, setProcessingError] = useState<string | null>(null);
  const [showUpload, setShowUpload] = useState(false);

  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    setProcessingProgress(0);
    setProcessingError(null);

    try {
      // Simulate processing steps
      setProcessingProgress(25);
      await new Promise(resolve => setTimeout(resolve, 800));

      // Parse file based on type
      let data: any[] = [];
      const fileName = file.name;

      if (file.type === 'application/json' || fileName.endsWith('.json')) {
        const text = await file.text();
        const parsed = JSON.parse(text);
        data = Array.isArray(parsed) ? parsed : [parsed];
      } else if (file.type === 'text/csv' || fileName.endsWith('.csv')) {
        const text = await file.text();
        data = parseCSV(text);
      } else if (fileName.endsWith('.txt')) {
        const text = await file.text();
        data = text.split('\n').map((line, index) => ({ 
          line: index + 1, 
          content: line.trim() 
        })).filter(item => item.content);
      } else {
        // For demo purposes, create sample data for other file types
        data = generateSampleData(fileName);
      }

      setProcessingProgress(50);
      await new Promise(resolve => setTimeout(resolve, 1000));

      setProcessingProgress(75);
      await new Promise(resolve => setTimeout(resolve, 800));

      setProcessingProgress(100);
      await new Promise(resolve => setTimeout(resolve, 500));

      setProcessedData({
        fileName,
        data,
        originalSize: file.size
      });

      toast({
        title: "File processed successfully!",
        description: `Loaded ${data.length} records from ${fileName}`,
      });

    } catch (error) {
      setProcessingError(error instanceof Error ? error.message : 'Failed to process file');
      toast({
        title: "Processing failed",
        description: "Please check your file format and try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDataPaste = async (data: string) => {
    setIsProcessing(true);
    setProcessingProgress(0);
    setProcessingError(null);

    try {
      setProcessingProgress(25);
      await new Promise(resolve => setTimeout(resolve, 500));

      let parsedData: any[] = [];

      // Try to parse as JSON first
      try {
        const parsed = JSON.parse(data);
        parsedData = Array.isArray(parsed) ? parsed : [parsed];
      } catch {
        // Try to parse as CSV
        if (data.includes(',') || data.includes('\t')) {
          parsedData = parseCSV(data);
        } else {
          // Treat as plain text
          parsedData = data.split('\n').map((line, index) => ({ 
            line: index + 1, 
            content: line.trim() 
          })).filter(item => item.content);
        }
      }

      setProcessingProgress(75);
      await new Promise(resolve => setTimeout(resolve, 800));

      setProcessingProgress(100);
      await new Promise(resolve => setTimeout(resolve, 300));

      setProcessedData({
        fileName: 'Pasted Data',
        data: parsedData,
        originalSize: data.length
      });

      toast({
        title: "Data processed successfully!",
        description: `Parsed ${parsedData.length} records`,
      });

    } catch (error) {
      setProcessingError(error instanceof Error ? error.message : 'Failed to process data');
      toast({
        title: "Processing failed",
        description: "Please check your data format and try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTransform = (transformType: string) => {
    toast({
      title: "AI Transform Started",
      description: `Applying ${transformType} transformation...`,
    });
    
    // Simulate AI transformation
    setTimeout(() => {
      toast({
        title: "Transform Complete",
        description: `${transformType} applied successfully!`,
      });
    }, 2000);
  };

  const handleExport = (format: string) => {
    if (!processedData) return;

    let content = '';
    let mimeType = '';
    let filename = '';

    switch (format) {
      case 'json':
        content = JSON.stringify(processedData.data, null, 2);
        mimeType = 'application/json';
        filename = `export_${Date.now()}.json`;
        break;
      case 'csv':
        content = convertToCSV(processedData.data);
        mimeType = 'text/csv';
        filename = `export_${Date.now()}.csv`;
        break;
      case 'excel':
        toast({
          title: "Excel Export",
          description: "Excel export feature coming soon!",
        });
        return;
      case 'sql':
        content = convertToSQL(processedData.data);
        mimeType = 'text/sql';
        filename = `export_${Date.now()}.sql`;
        break;
    }

    // Create and download file
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: `Downloaded ${filename}`,
    });
  };

  const handleGetStarted = () => {
    setShowUpload(true);
  };

  const handleBackToHome = () => {
    setShowUpload(false);
    setProcessedData(null);
    setIsProcessing(false);
    setProcessingError(null);
    setProcessingProgress(0);
  };

  return (
    <div className="dark min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {!showUpload && !processedData && !isProcessing && (
        <HeroSection onGetStarted={handleGetStarted} />
      )}

      {(showUpload || processedData || isProcessing) && (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="flex justify-end mb-6">
            <BackButton variant="ghost" size="sm" className="bg-background/80 backdrop-blur-sm hover:bg-background/90" />
          </div>

          {showUpload && !processedData && !isProcessing && (
            <DataUpload 
              onFileUpload={handleFileUpload}
              onDataPaste={handleDataPaste}
            />
          )}

          {isProcessing && (
            <ProcessingStatus
              isProcessing={isProcessing}
              progress={processingProgress}
              error={processingError}
            />
          )}

          {processedData && !isProcessing && (
            <DataPreview
              fileName={processedData.fileName}
              data={processedData.data}
              processing={isProcessing}
              onTransform={handleTransform}
              onExport={handleExport}
            />
          )}
        </div>
      )}
    </div>
  );
};

// Helper functions
const parseCSV = (text: string): any[] => {
  const lines = text.trim().split('\n');
  if (lines.length === 0) return [];

  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
  const data: any[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
    const row: any = {};
    headers.forEach((header, index) => {
      row[header] = values[index] || '';
    });
    data.push(row);
  }

  return data;
};

const convertToCSV = (data: any[]): string => {
  if (data.length === 0) return '';

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
  ].join('\n');

  return csvContent;
};

const convertToSQL = (data: any[]): string => {
  if (data.length === 0) return '';

  const tableName = 'imported_data';
  const columns = Object.keys(data[0]);
  
  const createTable = `CREATE TABLE ${tableName} (\n${columns.map(col => `  ${col} TEXT`).join(',\n')}\n);\n\n`;
  
  const insertStatements = data.map(row => {
    const values = columns.map(col => `'${String(row[col] || '').replace(/'/g, "''")}'`).join(', ');
    return `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${values});`;
  }).join('\n');

  return createTable + insertStatements;
};

const generateSampleData = (fileName: string): any[] => {
  // Generate sample data based on file type for demo
  return [
    { id: 1, name: 'Sample Data 1', type: 'Generated', source: fileName },
    { id: 2, name: 'Sample Data 2', type: 'Generated', source: fileName },
    { id: 3, name: 'Sample Data 3', type: 'Generated', source: fileName },
  ];
};

export default Index;

// Note: This file is getting quite long at 304+ lines and should be refactored into smaller components
