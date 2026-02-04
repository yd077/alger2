import React from 'react';

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  imageUrl: string;
}

export interface Program {
  title: string;
  description: string;
  icon: React.ReactNode;
}