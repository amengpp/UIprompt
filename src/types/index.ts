// 用户角色类型
export type UserRole = 'product-manager' | 'ui-designer' | 'general';

// Prompt 分类类型
export type PromptCategory = 
  | 'prototype-design'     // 原型设计
  | 'ui-design'           // UI设计
  | 'ux-research'         // 用户研究
  | 'product-strategy'    // 产品策略
  | 'design-system'       // 设计系统
  | 'user-interface'      // 用户界面
  | 'interaction-design'  // 交互设计
  | 'visual-design';      // 视觉设计

// Prompt 难度等级
export type PromptLevel = 'beginner' | 'intermediate' | 'advanced';

// Prompt 使用场景
export type PromptUseCase = 
  | 'brainstorming'       // 头脑风暴
  | 'wireframing'         // 线框图
  | 'mockup'              // 模型设计
  | 'presentation'        // 演示文稿
  | 'documentation'       // 文档撰写
  | 'user-story'          // 用户故事
  | 'requirement'         // 需求分析
  | 'testing';            // 测试设计

// Prompt 核心数据结构
export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  category: PromptCategory;
  targetRole: UserRole[];
  level: PromptLevel;
  useCase: PromptUseCase[];
  tags: string[];
  author: string;
  createdAt: string;
  updatedAt: string;
  likes: number;
  views: number;
  featured: boolean;
  example?: {
    input: string;
    output: string;
  };
}

// 分类信息
export interface Category {
  id: PromptCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
  targetRoles: UserRole[];
  promptCount: number;
}

// 用户角色信息
export interface RoleInfo {
  id: UserRole;
  name: string;
  title: string;
  description: string;
  benefits: string[];
  primaryCategories: PromptCategory[];
  featuredPrompts: string[]; // Prompt IDs
  color: string;
  icon: string;
}

// 搜索筛选参数
export interface SearchFilters {
  query?: string;
  category?: PromptCategory;
  role?: UserRole;
  level?: PromptLevel;
  useCase?: PromptUseCase;
  tags?: string[];
  featured?: boolean;
}

// 分页参数
export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
}

// API 响应类型
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  pagination?: PaginationParams;
}

// 统计数据
export interface Statistics {
  totalPrompts: number;
  totalCategories: number;
  totalViews: number;
  totalLikes: number;
  popularCategories: {
    category: PromptCategory;
    count: number;
  }[];
  recentPrompts: Prompt[];
}