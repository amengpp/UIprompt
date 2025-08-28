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
  PaintBrushIcon,
  Squares2X2Icon,
  ColorSwatchIcon,
  DevicePhoneMobileIcon,
  CubeTransparentIcon,
  SparklesIcon,
  EyeIcon,
  HandRaisedIcon
} from '@heroicons/react/24/outline';

export default function UIDesignerPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | 'all'>('all');
  
  // 获取UI设计师角色信息
  const designerRole = getRoleById('ui-designer');
  
  // 获取UI设计师相关的Prompt
  const designerPrompts = getPromptsByRole('ui-designer');
  
  // 获取UI设计师相关的分类
  const designerCategories = mockCategories.filter(category => 
    category.targetRoles.includes('ui-designer')
  );
  
  // 根据选择的分类过滤Prompt
  const filteredPrompts = selectedCategory === 'all' 
    ? designerPrompts 
    : getPromptsByCategory(selectedCategory);

  // 处理Prompt点击
  const handlePromptClick = (promptId: string) => {
    router.push(`/prompts/${promptId}`);
  };

  // 处理分类点击
  const handleCategoryClick = (categoryId: PromptCategory | 'all') => {
    setSelectedCategory(categoryId);
  };

  // UI设计师设计流程图标映射
  const designWorkflowIcons = {
    'research': <EyeIcon className="w-6 h-6" />,
    'wireframe': <Squares2X2Icon className="w-6 h-6" />,
    'design-system': <CubeTransparentIcon className="w-6 h-6" />,
    'visual-design': <PaintBrushIcon className="w-6 h-6" />,
    'prototype': <DevicePhoneMobileIcon className="w-6 h-6" />,
    'usability-test': <HandRaisedIcon className="w-6 h-6" />,
    'iteration': <SparklesIcon className="w-6 h-6" />,
    'handoff': <ColorSwatchIcon className="w-6 h-6" />
  };

  const designWorkflowSteps = [
    {
      id: 'research',
      title: '用户研究',
      description: '深入了解用户需求和痛点',
      prompts: designerPrompts.filter(p => p.tags.includes('用户研究')).length || 4
    },
    {
      id: 'wireframe',
      title: '信息架构',
      description: '构建清晰的信息层级结构',
      prompts: designerPrompts.filter(p => p.tags.includes('信息架构')).length || 3
    },
    {
      id: 'design-system',
      title: '设计系统',
      description: '建立统一的设计语言',
      prompts: designerPrompts.filter(p => p.tags.includes('设计系统')).length || 6
    },
    {
      id: 'visual-design',
      title: '视觉设计',
      description: '创造美观的视觉界面',
      prompts: designerPrompts.filter(p => p.tags.includes('视觉设计')).length || 5
    },
    {
      id: 'prototype',
      title: '交互原型',
      description: '制作可交互的设计原型',
      prompts: designerPrompts.filter(p => p.tags.includes('交互设计')).length || 4
    },
    {
      id: 'usability-test',
      title: '可用性测试',
      description: '验证设计方案的有效性',
      prompts: designerPrompts.filter(p => p.tags.includes('用户测试')).length || 3
    },
    {
      id: 'iteration',
      title: '迭代优化',
      description: '基于反馈持续改进设计',
      prompts: designerPrompts.filter(p => p.tags.includes('产品优化')).length || 3
    },
    {
      id: 'handoff',
      title: '开发交付',
      description: '与开发团队协作实现设计',
      prompts: designerPrompts.filter(p => p.tags.includes('开发协作')).length || 2
    }
  ];

  // 设计技能分类
  const designSkills = [
    {
      category: 'UI设计',
      icon: '💻',
      color: 'from-blue-400 to-blue-600',
      description: '界面设计基础技能',
      count: designerPrompts.filter(p => p.category === 'ui-design').length
    },
    {
      category: '视觉设计',
      icon: '🎨',
      color: 'from-pink-400 to-pink-600',
      description: '色彩、字体、布局',
      count: designerPrompts.filter(p => p.category === 'visual-design').length
    },
    {
      category: '交互设计',
      icon: '🤝',
      color: 'from-purple-400 to-purple-600',
      description: '用户体验设计',
      count: designerPrompts.filter(p => p.category === 'interaction-design').length
    },
    {
      category: '设计系统',
      icon: '🎛️',
      color: 'from-green-400 to-green-600',
      description: '组件库和规范',
      count: designerPrompts.filter(p => p.category === 'design-system').length
    }
  ];

  return (
    <MainLayout
      title="UI设计师专区"
      description="专业的UI/UX设计助手，从用户研究到开发交付，全流程AI工具助力设计师创造出色的数字产品体验"
    >
      {/* Hero区域 */}
      <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-4xl mr-3">{designerRole?.icon}</span>
                <span className="text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                  UI设计师专属
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                用AI释放您的
                <span className="text-purple-600">设计创意</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                从用户研究到开发交付，覆盖设计全流程的专业AI工具集。
                提升设计效率，激发创意灵感，让每一个设计决策都有理有据。
              </p>
              <div className="grid grid-cols-2 gap-6">
                {designerRole?.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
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
                  <span className="text-2xl font-bold text-purple-600">{designerPrompts.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">设计分类</span>
                  <span className="text-2xl font-bold text-purple-600">{designerCategories.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">设计流程</span>
                  <span className="text-2xl font-bold text-purple-600">{designWorkflowSteps.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">总使用次数</span>
                  <span className="text-2xl font-bold text-purple-600">
                    {designerPrompts.reduce((sum, prompt) => sum + prompt.views, 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 设计技能分类 */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">设计技能提升</h2>
            <p className="text-xl text-gray-600">
              从基础到高级，全面提升您的设计技能
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {designSkills.map((skill, index) => (
              <div key={index} className="group relative overflow-hidden rounded-xl bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{skill.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">{skill.category}</h3>
                      <p className="text-sm text-gray-500">{skill.count} 个Prompt</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{skill.description}</p>
                  <button 
                    className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    onClick={() => {
                      // 滚动到Prompt区域并筛选对应分类
                      const categoryId = skill.category === 'UI设计' ? 'ui-design' : 
                                       skill.category === '视觉设计' ? 'visual-design' :
                                       skill.category === '交互设计' ? 'interaction-design' :
                                       skill.category === '设计系统' ? 'design-system' : 'ui-design';
                      setSelectedCategory(categoryId as PromptCategory);
                      document.getElementById('prompts-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    探索工具 →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* UI设计师工作流程 */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">UI设计师工作流程</h2>
            <p className="text-xl text-gray-600">
              从用户研究到设计交付，每个环节都有AI助手为您提效
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {designWorkflowSteps.map((step, index) => (
              <div key={step.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mr-4">
                    {designWorkflowIcons[step.id as keyof typeof designWorkflowIcons]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.prompts} 个Prompt</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{step.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-purple-600 font-medium">
                    第 {index + 1} 步
                  </span>
                  <button 
                    className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                    onClick={() => {
                      document.getElementById('prompts-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    查看工具 →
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
          <h2 className="text-2xl font-bold text-gray-900 mb-8">专属设计工具</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            <button
              onClick={() => handleCategoryClick('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部 ({designerPrompts.length})
            </button>
            {designerCategories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white'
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
                ? '所有设计工具' 
                : `${mockCategories.find(c => c.id === selectedCategory)?.name} 工具`}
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
                  onClick={handlePromptClick}
                  variant="detailed"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PaintBrushIcon className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无相关工具</h3>
              <p className="text-gray-500">
                该分类下暂时没有设计工具，请选择其他分类查看
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 开始创作CTA */}
      <div className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            准备好释放您的设计创意了吗？
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            立即开始使用我们的AI设计工具，让每一个像素都散发创意光芒
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => router.push('/prompts')}
              className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              探索所有工具
            </button>
            <button 
              onClick={() => {
                document.getElementById('prompts-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors"
            >
              开始设计之旅
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}