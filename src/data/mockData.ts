import { 
  Prompt, 
  Category, 
  RoleInfo, 
  PromptCategory, 
  UserRole, 
  Statistics 
} from '../types';

// Mock Prompt 数据
export const mockPrompts: Prompt[] = [
  {
    id: 'prompt-001',
    title: '移动端原型设计助手',
    description: '专业的移动应用原型设计提示语，帮助产品经理快速创建高质量的App原型',
    content: `作为一名资深的移动端产品设计师，请帮我设计一个[APP类型]的移动应用原型。

具体要求：
1. 目标用户：[用户群体描述]
2. 核心功能：[核心功能列表]
3. 设计风格：[设计风格偏好]
4. 平台：[iOS/Android/跨平台]

请提供：
- 主要界面的布局设计
- 用户交互流程图
- 关键功能的交互说明
- 设计规范建议`,
    category: 'prototype-design',
    targetRole: ['product-manager'],
    level: 'intermediate',
    useCase: ['wireframing', 'mockup'],
    tags: ['移动端', '原型设计', 'App', 'UI/UX'],
    author: 'AI设计专家',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
    likes: 126,
    views: 1543,
    featured: true,
    example: {
      input: '购物类App，目标用户是25-35岁的都市白领，核心功能包括商品浏览、购物车、支付、订单管理',
      output: '基于您的需求，我为您设计了一个现代化的购物App原型...'
    }
  },
  {
    id: 'prompt-002',
    title: 'UI设计系统构建指南',
    description: '帮助UI设计师建立完整的设计系统，包括颜色、字体、组件等设计规范',
    content: `作为设计系统专家，请帮我构建一套完整的UI设计系统。

项目信息：
- 产品类型：[产品类型]
- 品牌调性：[品牌特征]
- 目标平台：[Web/Mobile/Desktop]
- 设计风格：[现代/极简/工业等]

请提供：
1. 颜色体系（主色、辅助色、语义色）
2. 字体规范（字号、行高、字重）
3. 间距系统（8px网格系统）
4. 组件库清单
5. 图标风格指南
6. 响应式断点规则`,
    category: 'design-system',
    targetRole: ['ui-designer'],
    level: 'advanced',
    useCase: ['documentation', 'brainstorming'],
    tags: ['设计系统', 'UI规范', '组件库', '品牌设计'],
    author: 'UI设计专家',
    createdAt: '2024-01-12',
    updatedAt: '2024-01-12',
    likes: 89,
    views: 967,
    featured: true
  },
  {
    id: 'prompt-003',
    title: '用户体验研究计划制定',
    description: '协助产品经理制定全面的用户体验研究计划，包括用户访谈、可用性测试等',
    content: `作为UX研究专家，请帮我制定一个完整的用户体验研究计划。

产品背景：
- 产品名称：[产品名称]
- 产品阶段：[概念期/开发期/上线期]
- 研究目标：[具体研究问题]
- 预算限制：[预算范围]

请包含以下内容：
1. 研究目标和假设
2. 目标用户画像
3. 研究方法选择（定性/定量）
4. 具体执行计划
5. 数据收集方法
6. 分析框架
7. 结果呈现方式`,
    category: 'ux-research',
    targetRole: ['product-manager'],
    level: 'intermediate',
    useCase: ['user-story', 'testing'],
    tags: ['用户研究', 'UX', '用户测试', '数据分析'],
    author: 'UX研究专家',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-10',
    likes: 67,
    views: 723,
    featured: false
  },
  {
    id: 'prompt-004',
    title: '交互设计优化方案',
    description: '针对现有产品的交互问题，提供专业的优化建议和解决方案',
    content: `作为交互设计专家，请分析并优化以下产品的交互设计。

现状分析：
- 产品类型：[产品类型]
- 主要问题：[具体交互问题]
- 用户反馈：[用户痛点]
- 业务目标：[期望达成的目标]

请提供：
1. 问题根因分析
2. 交互流程优化建议
3. 界面布局改进方案
4. 用户引导策略
5. 微交互设计建议
6. A/B测试方案
7. 成功指标定义`,
    category: 'interaction-design',
    targetRole: ['ui-designer', 'product-manager'],
    level: 'advanced',
    useCase: ['testing', 'brainstorming'],
    tags: ['交互设计', '用户体验', '产品优化', 'A/B测试'],
    author: '交互设计专家',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-08',
    likes: 94,
    views: 1156,
    featured: true
  },
  {
    id: 'prompt-005',
    title: '产品需求文档(PRD)模板',
    description: '标准化的产品需求文档模板，帮助产品经理高效撰写专业的PRD',
    content: `作为产品经理，请使用以下结构撰写产品需求文档。

# [产品名称] 需求文档 v[版本号]

## 1. 产品概述
- 产品背景
- 产品定位
- 目标用户
- 核心价值

## 2. 需求分析
- 业务需求
- 用户需求
- 功能需求
- 非功能需求

## 3. 产品方案
- 功能模块
- 交互流程
- 界面原型
- 技术方案

## 4. 实施计划
- 开发排期
- 里程碑
- 风险评估
- 验收标准

请针对[具体产品]完善这个模板。`,
    category: 'product-strategy',
    targetRole: ['product-manager'],
    level: 'beginner',
    useCase: ['documentation', 'requirement'],
    tags: ['PRD', '需求文档', '产品管理', '项目规划'],
    author: '产品专家',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-05',
    likes: 142,
    views: 1876,
    featured: false
  },
  {
    id: 'prompt-006',
    title: '视觉设计创意生成器',
    description: '基于品牌和产品特色，生成创新的视觉设计理念和实施方案',
    content: `作为资深视觉设计师，请为以下项目提供创意视觉设计方案。

项目详情：
- 品牌名称：[品牌名称]
- 行业领域：[行业类型]
- 目标受众：[受众描述]
- 品牌个性：[品牌特征词]
- 应用场景：[使用场景]

请提供：
1. 视觉风格定位
2. 色彩情绪板
3. 字体组合建议
4. 图形元素设计
5. 版式布局方案
6. 品牌应用延展
7. 差异化策略`,
    category: 'visual-design',
    targetRole: ['ui-designer'],
    level: 'intermediate',
    useCase: ['brainstorming', 'presentation'],
    tags: ['视觉设计', '品牌设计', '创意', '色彩搭配'],
    author: '视觉设计专家',
    createdAt: '2024-01-03',
    updatedAt: '2024-01-03',
    likes: 78,
    views: 856,
    featured: false
  }
];

// Mock 分类数据
export const mockCategories: Category[] = [
  {
    id: 'prototype-design',
    name: '原型设计',
    description: '快速创建产品原型，验证设计理念和用户体验',
    icon: '🎨',
    color: '#3B82F6',
    targetRoles: ['product-manager'],
    promptCount: 12
  },
  {
    id: 'ui-design',
    name: 'UI设计',
    description: '用户界面设计，创造美观实用的数字产品界面',
    icon: '💻',
    color: '#8B5CF6',
    targetRoles: ['ui-designer'],
    promptCount: 18
  },
  {
    id: 'ux-research',
    name: '用户研究',
    description: '深入了解用户需求，优化产品体验',
    icon: '🔍',
    color: '#10B981',
    targetRoles: ['product-manager', 'ui-designer'],
    promptCount: 8
  },
  {
    id: 'product-strategy',
    name: '产品策略',
    description: '制定产品方向，规划产品发展路径',
    icon: '📋',
    color: '#F59E0B',
    targetRoles: ['product-manager'],
    promptCount: 15
  },
  {
    id: 'design-system',
    name: '设计系统',
    description: '建立一致的设计语言和组件库',
    icon: '🎛️',
    color: '#EF4444',
    targetRoles: ['ui-designer'],
    promptCount: 9
  },
  {
    id: 'interaction-design',
    name: '交互设计',
    description: '设计用户与产品的交互方式',
    icon: '🤝',
    color: '#6366F1',
    targetRoles: ['ui-designer', 'product-manager'],
    promptCount: 11
  },
  {
    id: 'visual-design',
    name: '视觉设计',
    description: '创造吸引人的视觉元素和品牌形象',
    icon: '🎨',
    color: '#EC4899',
    targetRoles: ['ui-designer'],
    promptCount: 14
  },
  {
    id: 'user-interface',
    name: '用户界面',
    description: '设计直观易用的用户界面',
    icon: '📱',
    color: '#14B8A6',
    targetRoles: ['ui-designer'],
    promptCount: 16
  }
];

// Mock 用户角色数据
export const mockRoles: RoleInfo[] = [
  {
    id: 'product-manager',
    name: '产品经理',
    title: '赋能产品经理',
    description: '专为产品经理打造的AI设计工具集，提升产品设计效率和质量',
    benefits: [
      '快速生成产品原型',
      '优化用户体验设计',
      '制定产品策略规划',
      '提升团队协作效率'
    ],
    primaryCategories: ['prototype-design', 'product-strategy', 'ux-research'],
    featuredPrompts: ['prompt-001', 'prompt-003', 'prompt-005'],
    color: '#3B82F6',
    icon: '👨‍💼'
  },
  {
    id: 'ui-designer',
    name: 'UI设计师',
    title: '赋能UI设计师',
    description: '专业的UI/UX设计助手，助力设计师创造出色的数字产品体验',
    benefits: [
      '建立完整设计系统',
      '生成创意设计方案',
      '优化交互体验',
      '提升设计专业度'
    ],
    primaryCategories: ['ui-design', 'design-system', 'visual-design', 'interaction-design'],
    featuredPrompts: ['prompt-002', 'prompt-004', 'prompt-006'],
    color: '#8B5CF6',
    icon: '🎨'
  },
  {
    id: 'general',
    name: '通用用户',
    title: '通用设计助手',
    description: '适合所有设计爱好者和初学者的AI设计工具',
    benefits: [
      '学习设计基础',
      '获得设计灵感',
      '掌握设计技巧',
      '提升设计思维'
    ],
    primaryCategories: ['ui-design', 'visual-design'],
    featuredPrompts: ['prompt-001', 'prompt-006'],
    color: '#10B981',
    icon: '👥'
  }
];

// Mock 统计数据
export const mockStatistics: Statistics = {
  totalPrompts: 87,
  totalCategories: 8,
  totalViews: 25634,
  totalLikes: 1456,
  popularCategories: [
    { category: 'ui-design', count: 18 },
    { category: 'prototype-design', count: 12 },
    { category: 'product-strategy', count: 15 },
    { category: 'visual-design', count: 14 }
  ],
  recentPrompts: mockPrompts.slice(0, 3)
};

// 工具函数
export function getPromptsByCategory(category: PromptCategory): Prompt[] {
  return mockPrompts.filter(prompt => prompt.category === category);
}

export function getPromptsByRole(role: UserRole): Prompt[] {
  return mockPrompts.filter(prompt => prompt.targetRole.includes(role));
}

export function getFeaturedPrompts(): Prompt[] {
  return mockPrompts.filter(prompt => prompt.featured);
}

export function getPromptById(id: string): Prompt | undefined {
  return mockPrompts.find(prompt => prompt.id === id);
}

export function getCategoryById(id: PromptCategory): Category | undefined {
  return mockCategories.find(category => category.id === id);
}

export function getRoleById(id: UserRole): RoleInfo | undefined {
  return mockRoles.find(role => role.id === id);
}

export function searchPrompts(query: string): Prompt[] {
  const lowercaseQuery = query.toLowerCase();
  return mockPrompts.filter(prompt => 
    prompt.title.toLowerCase().includes(lowercaseQuery) ||
    prompt.description.toLowerCase().includes(lowercaseQuery) ||
    prompt.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}