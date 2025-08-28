import { 
  Prompt, 
  Category, 
  RoleInfo, 
  PromptCategory, 
  UserRole 
} from '../types';

// 测试用的简化 Prompt 数据
export const testPrompts: Prompt[] = [
  {
    id: 'test-prompt-1',
    title: '测试原型设计Prompt',
    description: '这是一个用于测试的原型设计提示语',
    content: '测试内容：请设计一个移动应用的原型',
    category: 'prototype-design',
    targetRole: ['product-manager'],
    level: 'beginner',
    useCase: ['wireframing'],
    tags: ['测试', '原型'],
    author: '测试作者',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    likes: 10,
    views: 100,
    featured: true,
    example: {
      input: '测试输入',
      output: '测试输出'
    }
  },
  {
    id: 'test-prompt-2',
    title: '测试UI设计Prompt',
    description: '这是一个用于测试的UI设计提示语',
    content: '测试内容：请设计一个现代化的用户界面',
    category: 'ui-design',
    targetRole: ['ui-designer'],
    level: 'intermediate',
    useCase: ['mockup'],
    tags: ['测试', 'UI'],
    author: '测试作者',
    createdAt: '2024-01-02',
    updatedAt: '2024-01-02',
    likes: 5,
    views: 50,
    featured: false
  }
];

// 测试用的分类数据
export const testCategories: Category[] = [
  {
    id: 'prototype-design',
    name: '原型设计',
    description: '测试分类描述',
    icon: '🎨',
    color: '#3B82F6',
    targetRoles: ['product-manager'],
    promptCount: 1
  },
  {
    id: 'ui-design',
    name: 'UI设计',
    description: '测试UI设计分类',
    icon: '💻',
    color: '#8B5CF6',
    targetRoles: ['ui-designer'],
    promptCount: 1
  }
];

// 测试用的角色数据
export const testRoles: RoleInfo[] = [
  {
    id: 'product-manager',
    name: '产品经理',
    title: '测试产品经理',
    description: '测试产品经理描述',
    benefits: ['测试收益1', '测试收益2'],
    primaryCategories: ['prototype-design'],
    featuredPrompts: ['test-prompt-1'],
    color: '#3B82F6',
    icon: '👨‍💼'
  },
  {
    id: 'ui-designer',
    name: 'UI设计师',
    title: '测试UI设计师',
    description: '测试UI设计师描述',
    benefits: ['测试收益A', '测试收益B'],
    primaryCategories: ['ui-design'],
    featuredPrompts: ['test-prompt-2'],
    color: '#8B5CF6',
    icon: '🎨'
  }
];

// 测试工具函数
export const testUtils = {
  createMockPrompt: (overrides: Partial<Prompt> = {}): Prompt => ({
    id: 'mock-prompt',
    title: 'Mock Prompt',
    description: 'Mock Description',
    content: 'Mock Content',
    category: 'ui-design',
    targetRole: ['ui-designer'],
    level: 'beginner',
    useCase: ['mockup'],
    tags: ['mock'],
    author: 'Mock Author',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
    likes: 0,
    views: 0,
    featured: false,
    ...overrides
  }),

  createMockCategory: (overrides: Partial<Category> = {}): Category => ({
    id: 'ui-design',
    name: 'Mock Category',
    description: 'Mock Category Description',
    icon: '🎨',
    color: '#000000',
    targetRoles: ['ui-designer'],
    promptCount: 0,
    ...overrides
  }),

  createMockRole: (overrides: Partial<RoleInfo> = {}): RoleInfo => ({
    id: 'ui-designer',
    name: 'Mock Role',
    title: 'Mock Role Title',
    description: 'Mock Role Description',
    benefits: ['Mock Benefit'],
    primaryCategories: ['ui-design'],
    featuredPrompts: [],
    color: '#000000',
    icon: '🎨',
    ...overrides
  })
};

// 测试常量
export const testConstants = {
  PROMPT_IDS: {
    VALID: 'test-prompt-1',
    INVALID: 'non-existent-prompt',
    FEATURED: 'test-prompt-1'
  },
  CATEGORIES: {
    PROTOTYPE: 'prototype-design' as PromptCategory,
    UI_DESIGN: 'ui-design' as PromptCategory
  },
  ROLES: {
    PM: 'product-manager' as UserRole,
    DESIGNER: 'ui-designer' as UserRole
  },
  SEARCH_QUERIES: {
    MATCHING: '测试',
    NON_MATCHING: 'xyz123'
  }
};

// 模拟异步数据获取
export const mockAsyncData = {
  getPromptsAsync: (delay = 100): Promise<Prompt[]> => 
    new Promise(resolve => setTimeout(() => resolve(testPrompts), delay)),
  
  getCategoriesAsync: (delay = 100): Promise<Category[]> => 
    new Promise(resolve => setTimeout(() => resolve(testCategories), delay)),
  
  getRolesAsync: (delay = 100): Promise<RoleInfo[]> => 
    new Promise(resolve => setTimeout(() => resolve(testRoles), delay)),
  
  getPromptByIdAsync: (id: string, delay = 100): Promise<Prompt | null> => 
    new Promise(resolve => 
      setTimeout(() => {
        const prompt = testPrompts.find(p => p.id === id) || null;
        resolve(prompt);
      }, delay)
    )
};

// 错误测试数据
export const errorTestData = {
  networkError: new Error('网络错误'),
  notFoundError: new Error('数据未找到'),
  validationError: new Error('数据验证失败')
};