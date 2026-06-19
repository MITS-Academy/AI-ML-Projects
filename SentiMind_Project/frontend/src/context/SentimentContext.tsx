"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Emotion = {
  name: string;
  value: number;
};

export type AnalyzedItem = {
  id: string;
  text: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  score: number;
  emotions: Emotion[];
  topics: string[];
  timestamp: string;
};

interface SentimentContextType {
  data: AnalyzedItem[];
  addData: (item: Omit<AnalyzedItem, 'id' | 'timestamp'>) => void;
  getOverallStats: () => any;
}

const initialData: AnalyzedItem[] = [
  {
    id: "1",
    text: "I love the amazing quality of this app! The UI is incredibly smooth and intuitive.",
    sentiment: "Positive",
    score: 96,
    emotions: [
      { name: "Satisfaction", value: 85 },
      { name: "Excitement", value: 45 },
      { name: "Neutrality", value: 5 }
    ],
    topics: ["Product Quality", "User Experience"],
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: "2",
    text: "The recent update is okay, but I'm still having some minor issues logging in occasionally.",
    sentiment: "Neutral",
    score: 75,
    emotions: [
      { name: "Neutrality", value: 80 },
      { name: "Frustration", value: 15 },
      { name: "Curiosity", value: 10 }
    ],
    topics: ["Login", "Bugs"],
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    id: "3",
    text: "I hate the shipping delays on this product. It took three weeks to arrive and customer support was unhelpful.",
    sentiment: "Negative",
    score: 89,
    emotions: [
      { name: "Frustration", value: 85 },
      { name: "Anger", value: 45 },
      { name: "Disappointment", value: 65 }
    ],
    topics: ["Shipping", "Customer Service"],
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

const SentimentContext = createContext<SentimentContextType | undefined>(undefined);

export function SentimentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AnalyzedItem[]>(initialData);

  const addData = (item: Omit<AnalyzedItem, 'id' | 'timestamp'>) => {
    const newItem: AnalyzedItem = {
      ...item,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString()
    };
    setData(prev => [newItem, ...prev]);
  };

  const getOverallStats = () => {
    if (data.length === 0) return null;
    
    const total = data.length;
    const positive = data.filter(d => d.sentiment === 'Positive').length;
    const negative = data.filter(d => d.sentiment === 'Negative').length;
    const neutral = data.filter(d => d.sentiment === 'Neutral').length;
    
    // Aggregate emotions
    const emotionMap: Record<string, number> = {};
    data.forEach(item => {
      item.emotions.forEach(e => {
        emotionMap[e.name] = (emotionMap[e.name] || 0) + e.value;
      });
    });
    
    const aggregatedEmotions = Object.entries(emotionMap).map(([name, val]) => ({
      name,
      value: Math.round(val / total)
    })).sort((a, b) => b.value - a.value);

    // Aggregate topics
    const topicsMap: Record<string, number> = {};
    data.forEach(item => {
      item.topics.forEach(t => {
        topicsMap[t] = (topicsMap[t] || 0) + 1;
      });
    });
    
    const trendingTopics = Object.entries(topicsMap).map(([name, count]) => ({
      name,
      count
    })).sort((a, b) => b.count - a.count);

    return {
      percentages: {
        positive: Math.round((positive / total) * 100),
        negative: Math.round((negative / total) * 100),
        neutral: Math.round((neutral / total) * 100)
      },
      emotions: aggregatedEmotions,
      trendingTopics,
      totalAnalyzed: total
    };
  };

  return (
    <SentimentContext.Provider value={{ data, addData, getOverallStats }}>
      {children}
    </SentimentContext.Provider>
  );
}

export function useSentiment() {
  const context = useContext(SentimentContext);
  if (context === undefined) {
    throw new Error('useSentiment must be used within a SentimentProvider');
  }
  return context;
}
