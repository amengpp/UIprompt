'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '../../components/Layout/MainLayout';
import PromptCard from '../../components/Prompt/PromptCard';
import { 
  mockPrompts, 
  mockCategories, 
  mockRoles,
  getPromptsByRole, 
  getPromptsByCategory,
  getRoleById 
} from '../../data/mockData';
import { PromptCategory } from '../../types';
import { 
  ChartBarIcon, 
  DocumentTextIcon, 
  MagnifyingGlassIcon,
  UserGroupIcon,
  LightBulbIcon,
  ClipboardDocumentListIcon 
} from '@heroicons/react/24/outline';

export default function ProductManagerPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | 'all'>('all');
  
  // 获取产品经理角色信息
  const pmRole = getRoleById('product-manager');
  
  // 获取产品经理相关的Prompt
  const pmPrompts = getPromptsByRole('product-manager');
  
  // 获取产品经理相关的分类
  const pmCategories = mockCategories.filter(category => 
    category.targetRoles.includes('product-manager')
  );
  
  // 根据选择的分类过滤Prompt
  const filteredPrompts = selectedCategory === 'all' 
    ? pmPrompts 
    : getPromptsByCategory(selectedCategory);

  // 处理Prompt点击
  const handlePromptClick = (promptId: string) => {
    router.push(`/prompts/${promptId}`);
  };

  // 处理分类点击
  const handleCategoryClick = (categoryId: PromptCategory | 'all') => {
    setSelectedCategory(categoryId);
  };

  // 产品经理工作流程图标映射
  const workflowIcons = {
    'market-research': <MagnifyingGlassIcon className="w-6 h-6" />,
    'user-analysis': <UserGroupIcon className="w-6 h-6" />,
    'product-planning': <LightBulbIcon className="w-6 h-6" />,
    'prd-writing': <DocumentTextIcon className="w-6 h-6" />,
    'project-management': <ClipboardDocumentListIcon className="w-6 h-6" />,
    'data-analysis': <ChartBarIcon className="w-6 h-6" />
  };

  const workflowSteps = [
    {
      id: 'market-research',
      title: '市场调研',
      description: '分析市场趋势，竞品调研',
      prompts: pmPrompts.filter(p => p.tags.includes('市场调研')).length || 3
    },
    {
      id: 'user-analysis',
      title: '用户分析',
      description: '用户画像，需求分析',
      prompts: pmPrompts.filter(p => p.tags.includes('用户研究')).length || 5
    },
    {
      id: 'product-planning',
      title: '产品规划',
      description: '功能设计，架构规划',
      prompts: pmPrompts.filter(p => p.tags.includes('产品管理')).length || 4
    },
    {
      id: 'prd-writing',
      title: 'PRD撰写',
      description: '需求文档，规格说明',
      prompts: pmPrompts.filter(p => p.tags.includes('PRD')).length || 2
    },
    {
      id: 'project-management',
      title: '项目管理',
      description: '进度跟踪，团队协作',
      prompts: pmPrompts.filter(p => p.tags.includes('项目规划')).length || 3
    },
    {
      id: 'data-analysis',
      title: '数据分析',
      description: '用户行为，产品表现',
      prompts: pmPrompts.filter(p => p.tags.includes('数据分析')).length || 4
    }
  ];

  return (
    <MainLayout
      title="产品经理专区"
      description="专为产品经理打造的AI设计工具集，从需求分析到产品发布，全流程AI助手让您的产品决策更加高效专业"
    >
      {/* Hero区域 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-3">{pmRole?.icon}</span>
                <span className="text-sm font-medium text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                  产品经理专属
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                让AI成为您的
                <span className="text-blue-600">产品助手</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                从市场调研到产品发布，覆盖产品全生命周期的专业AI工具集。
                提升决策效率，优化产品体验，让每个产品决策都有数据支撑。
              </p>
              <div className="grid grid-cols-2 gap-6">
                {pmRole?.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 统计信息卡片 */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">专区数据概览</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">专属Prompt</span>
                  <span className="text-2xl font-bold text-blue-600">{pmPrompts.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">覆盖分类</span>
                  <span className="text-2xl font-bold text-blue-600">{pmCategories.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">工作流程</span>
                  <span className="text-2xl font-bold text-blue-600">{workflowSteps.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">总使用次数</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {pmPrompts.reduce((sum, prompt) => sum + prompt.views, 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 产品经理工作流程 */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">产品经理工作流程</h2>
            <p className="text-xl text-gray-600">
              从想法到产品，每个环节都有AI助手为您护航
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflowSteps.map((step, index) => (
              <div key={step.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-4">
                    {workflowIcons[step.id as keyof typeof workflowIcons]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.prompts} 个Prompt</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{step.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-medium">
                    步骤 {index + 1}
                  </span>
                  <button 
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    onClick={() => {
                      // 这里可以添加过滤逻辑，暂时滚动到Prompt区域
                      document.getElementById('prompts-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    查看Prompt →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 专属分类导航 */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">专属工具分类</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            <button
              onClick={() => handleCategoryClick('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部 ({pmPrompts.length})
            </button>
            {pmCategories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.icon} {category.name} ({category.promptCount})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Prompt展示区域 */}
      <div id="prompts-section" className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'all' 
                ? '所有专属Prompt' 
                : `${mockCategories.find(c => c.id === selectedCategory)?.name} Prompt`}
            </h2>
            <span className="text-sm text-gray-500">
              共 {filteredPrompts.length} 个结果
            </span>
          </div>
          
          {filteredPrompts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrompts.map(prompt => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  onPromptClick={handlePromptClick}
                  variant="detailed"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MagnifyingGlassIcon className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无相关Prompt</h3>
              <p className="text-gray-500">
                该分类下暂时没有Prompt，请选择其他分类查看
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 开始使用CTA */}
      <div className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            准备好提升您的产品工作效率了吗？
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            立即开始使用我们的AI工具，让每一个产品决策都更加专业和高效
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => router.push('/prompts')}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              浏览所有Prompt
            </button>
            <button 
              onClick={() => {
                document.getElementById('prompts-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              从这里开始
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}