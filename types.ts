import React from 'react';

export interface Subject {
  id: string;
  name: string;
  weakness: number; // 0 to 1
  urgency: number; // 0 to 1
}

export interface PlanResult {
  id: string;
  name: string;
  priorityScore: number;
  allocatedHours: number;
  allocatedMinutes: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface StepItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}