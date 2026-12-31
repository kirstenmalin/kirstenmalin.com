import type { ReactNode } from 'react';

export type BlogPost = {
  /**
   * The post content, where each paragraph is a string in the array
   */
  content: ReactNode;
  /**
   * ISO date string yyyy-mm-dd
   */
  date: string;
  tags?: string[];
  title: string;
}

export type BlogPosts = BlogPost[];
