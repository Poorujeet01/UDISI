import React, { useState } from 'react';
import { ArrowRight, Brain, Zap, Shield, Globe, Play, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { BackButton } from '@/components/BackButton';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Back Button - Top Right */}
      <div className="absolute top-4 right-4 z-50">
        <BackButton variant="ghost" size="sm" className="bg-background/80 backdrop-blur-sm hover:bg-background/90" />
      </div>
      {/* Hero Content */}
      <div className="container mx-auto px-4 py-16 lg:py-24 max-w-6xl">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Zap className="w-4 h-4 mr-2" />
            AI-Powered Data Intelligence
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-system font-light tracking-tight">
            <span className="gradient-text font-medium">Transform</span>
            <span className="gradient-text font-medium"> Unstructured Data</span>
            <br />
            <span className="gradient-text font-medium">into Structured Insights</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-system font-light leading-relaxed">
            Upload any file format and watch our AI instantly convert it into clean, structured data ready for analysis.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center items-center">
            <Button 
              onClick={onGetStarted}
              variant="premium" 
              size="lg"
              className="px-12 py-6 text-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Start Processing Data
              <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="container mx-auto px-4 pb-16 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-2xl glass hover:bg-white/90 transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-primary flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-sf-pro font-semibold text-lg mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground font-system">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Demo Preview */}
      <div className="container mx-auto px-4 pb-16 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-system font-light mb-4">
            <span className="gradient-text font-medium">See the Magic in Action</span>
          </h2>
          <p className="text-xl text-muted-foreground font-system">
            Watch how unstructured data becomes organized intelligence
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Before */}
          <div className="space-y-4">
            <h3 className="text-xl font-sf-pro font-semibold text-center"><span className="gradient-text font-medium">Before: Messy Data</span></h3>
            <div className="bg-card border rounded-xl p-6 font-mono text-sm">
              <div className="text-muted-foreground mb-2">// Raw CSV Data</div>
              <div className="space-y-1 text-muted-foreground">
                <div>John Doe,25,Engineer,john@email.com</div>
                <div>Jane Smith  , 30 ,Designer,jane@email.com</div>
                <div>Bob Johnson,35,Manager,bob@email.com</div>
                <div>Alice Wilson,28,Developer,alice@email.com</div>
              </div>
            </div>
          </div>

          {/* After */}
          <div className="space-y-4">
            <h3 className="text-xl font-sf-pro font-semibold text-center"><span className="gradient-text font-medium">After: Structured Intelligence</span></h3>
            <div className="bg-card border rounded-xl p-6 font-mono text-sm">
              <div className="text-muted-foreground mb-2">// Clean JSON Output</div>
              <div className="space-y-1 text-muted-foreground">
                <div>{"{"}</div>
                <div className="pl-4">"employees": [</div>
                <div className="pl-8">{"{"}</div>
                <div className="pl-12">"name": "John Doe",</div>
                <div className="pl-12">"age": 25,</div>
                <div className="pl-12">"role": "Engineer",</div>
                <div className="pl-12">"email": "john@email.com"</div>
                <div className="pl-8">{"},"},</div>
                <div className="pl-8">...</div>
                <div className="pl-4">]</div>
                <div>{"}"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const benefits = [
  {
    icon: Brain,
    title: "AI-Powered",
    description: "Smart recognition of data patterns and automatic structure mapping"
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Real-time processing with immediate preview of transformed data"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Zero data retention option with bank-level encryption"
  },
  {
    icon: Globe,
    title: "Universal Formats",
    description: "Support for CSV, JSON, XML, Excel, PDF, and 50+ file types"
  }
];