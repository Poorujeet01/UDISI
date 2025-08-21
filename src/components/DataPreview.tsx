import React, { useState } from 'react';
import { 
  Table, 
  Download, 
  RefreshCw, 
  Zap, 
  FileJson, 
  FileSpreadsheet,
  Database,
  Eye,
  Brain,
  BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BackButton } from '@/components/BackButton';

interface DataPreviewProps {
  fileName?: string;
  data: any[];
  processing?: boolean;
  onTransform: (transformType: string) => void;
  onExport: (format: string) => void;
}

export const DataPreview: React.FC<DataPreviewProps> = ({
  fileName,
  data,
  processing = false,
  onTransform,
  onExport
}) => {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [rowsToShow, setRowsToShow] = useState<number>(10);
  const sampleData = data.slice(0, rowsToShow);
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  const aiSuggestions = [
    { icon: Brain, label: 'Clean Data', description: 'Remove duplicates and fix formatting' },
    { icon: BarChart3, label: 'Analyze Patterns', description: 'Find trends and insights' },
    { icon: Database, label: 'Normalize Schema', description: 'Optimize data structure' },
    { icon: Zap, label: 'Smart Transform', description: 'AI-powered data enhancement' }
  ];

  const exportFormats = [
    { format: 'json', icon: FileJson, label: 'JSON' },
    { format: 'csv', icon: Table, label: 'CSV' },
    { format: 'excel', icon: FileSpreadsheet, label: 'Excel' },
    { format: 'sql', icon: Database, label: 'SQL' }
  ];

  return (
    <div className="space-y-6">
      {/* Back Button - Top Right */}
      <div className="flex justify-end mb-4">
        <BackButton variant="ghost" size="sm" className="bg-background/80 backdrop-blur-sm hover:bg-background/90" />
      </div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold flex items-center">
            <Eye className="w-6 h-6 mr-2 text-primary" />
            Data Preview
          </h2>
          {fileName && (
            <p className="text-muted-foreground">
              File: <span className="gradient-text font-medium">{fileName}</span>
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-sm">
            {data.length} rows
          </Badge>
          <Badge variant="secondary" className="text-sm">
            {columns.length} columns
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="preview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="preview">Data Preview</TabsTrigger>
          <TabsTrigger value="ai-suggestions">AI Suggestions</TabsTrigger>
          <TabsTrigger value="export">Export Options</TabsTrigger>
        </TabsList>

        {/* Data Preview Tab */}
        <TabsContent value="preview" className="space-y-4">
          <Card className="overflow-hidden">
            <div className="p-4 border-b bg-gradient-secondary">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Raw Data</h3>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-3 text-left w-12">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedRows(sampleData.map((_, i) => i));
                          } else {
                            setSelectedRows([]);
                          }
                        }}
                      />
                    </th>
                    {columns.map((column) => (
                      <th key={column} className="p-3 text-left font-medium text-sm">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sampleData.map((row, index) => (
                    <tr 
                      key={index} 
                      className={`border-b hover:bg-muted/30 transition-colors ${
                        selectedRows.includes(index) ? 'bg-primary/5' : ''
                      }`}
                    >
                      <td className="p-3">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300"
                          checked={selectedRows.includes(index)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedRows([...selectedRows, index]);
                            } else {
                              setSelectedRows(selectedRows.filter(i => i !== index));
                            }
                          }}
                        />
                      </td>
                      {columns.map((column) => (
                        <td key={column} className="p-3 text-sm max-w-48 truncate">
                          {String(row[column] || '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {data.length > rowsToShow && (
              <div className="p-4 text-center text-sm text-muted-foreground border-t">
                Showing {Math.min(rowsToShow, data.length)} of {data.length} rows.
                <Button variant="link" className="p-0 ml-1 h-auto" onClick={() => setRowsToShow(Math.min(rowsToShow + 1000, data.length))}>
                  Load more
                </Button>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* AI Suggestions Tab */}
        <TabsContent value="ai-suggestions" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiSuggestions.map((suggestion, index) => (
              <Card key={index} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <suggestion.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h4 className="font-semibold">{suggestion.label}</h4>
                    <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onTransform(suggestion.label.toLowerCase())}
                      disabled={processing}
                    >
                      {processing ? (
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Zap className="w-4 h-4 mr-2" />
                      )}
                      Apply
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Export Options Tab */}
        <TabsContent value="export" className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {exportFormats.map((format) => (
              <Card 
                key={format.format}
                className="p-6 text-center hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onExport(format.format)}
              >
                <div className="space-y-3">
                  <div className="flex justify-center">
                    <div className="p-3 rounded-full bg-primary/10">
                      <format.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold">{format.label}</h4>
                    <Button size="sm" variant="outline" className="mt-2">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <Card className="p-6 bg-gradient-secondary">
            <h4 className="font-semibold mb-3">Export Settings</h4>
            <div className="space-y-3">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Include headers</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Compress output</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Include metadata</span>
              </label>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};