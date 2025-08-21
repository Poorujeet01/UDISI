import React, { useState, useRef } from 'react';
import { Upload, FileText, Image, Database, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface DataUploadProps {
  onFileUpload: (file: File) => void;
  onDataPaste: (data: string) => void;
}

export const DataUpload: React.FC<DataUploadProps> = ({ onFileUpload, onDataPaste }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [pastedData, setPastedData] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  const handlePasteData = () => {
    if (pastedData.trim()) {
      onDataPaste(pastedData);
      setPastedData('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-hero shadow-lg">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold gradient-text">
          AI Data Processor
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Transform any data format into structured, actionable insights with AI-powered intelligence.
          Upload files or paste data to get started.
        </p>
      </div>

      {/* File Upload Area */}
      <Card className="p-8 bg-gradient-card border-2">
        <div
          className={cn(
            "drop-zone p-12 text-center space-y-6",
            isDragging && "drop-zone-active"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="space-y-4">
            <div className="flex justify-center space-x-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Upload className="w-6 h-6 text-primary" />
              </div>
              <div className="p-3 rounded-full bg-green-500/10">
                <FileText className="w-6 h-6 text-green-500" />
              </div>
              <div className="p-3 rounded-full bg-purple-500/10">
                <Image className="w-6 h-6 text-purple-500" />
              </div>
              <div className="p-3 rounded-full bg-blue-500/10">
                <Database className="w-6 h-6 text-blue-500" />
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Upload Your Data</h3>
              <p className="text-muted-foreground">
                Drag & drop files here, or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports CSV, JSON, XML, Excel, Images, PDFs and more
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <Button 
              variant="premium" 
              size="lg"
              onClick={() => fileInputRef.current?.click()}
              className="text-lg px-8"
            >
              <Upload className="mr-2" />
              Choose Files
            </Button>
            
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileSelect}
              accept=".csv,.json,.xml,.xlsx,.xls,.pdf,.txt,.png,.jpg,.jpeg"
            />
          </div>
        </div>
      </Card>

      {/* Data Paste Area */}
      <Card className="p-6 bg-gradient-card">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center">
            <FileText className="w-5 h-5 mr-2 text-primary" />
            Or Paste Data Directly
          </h3>
          
          <textarea
            value={pastedData}
            onChange={(e) => setPastedData(e.target.value)}
            placeholder="Paste your raw data here (CSV, JSON, or any structured text)..."
            className="w-full h-32 p-4 border rounded-lg resize-none input-premium font-mono text-sm"
          />
          
          <Button 
            onClick={handlePasteData}
            disabled={!pastedData.trim()}
            variant="default"
          >
            <Sparkles className="mr-2" />
            Process Data
          </Button>
        </div>
      </Card>

      {/* Supported Formats */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-3">Supported formats:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['CSV', 'JSON', 'XML', 'Excel', 'PDF', 'Images', 'Plain Text'].map((format) => (
            <span 
              key={format}
              className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground"
            >
              {format}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};