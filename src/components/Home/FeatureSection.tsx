import React from 'react';
import Link from 'next/link';
import { 
  RocketLaunchIcon, 
  PaintBrushIcon, 
  UserGroupIcon, 
  LightBulbIcon,
  ClockIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { FeatureSectionProps, FeatureItem } from '../../types/components';

/**
 * 功能特色组件
 * 展示网站的核心功能和优势
 */
const FeatureSection: React.FC<FeatureSectionProps> = ({
  features,
  className = ''
}) => {
  // 默认功能列表
  const defaultFeatures: FeatureItem[] = [
    {
      id: 'prototype-design',
      icon: 'RocketLaunchIcon',
      title: '快速原型设计',
      description: '专业的原型设计 Prompt，帮助产品经理快速创建高质量的产品原型，从概念到可视化一步到位。',
      link: '/prompts?category=prototype-design'
    },
    {
      id: 'ui-design',
      icon: 'PaintBrushIcon',
      title: '精美UI设计',
      description: '丰富的UI设计提示语库，涵盖界面设计、视觉风格、组件设计等各个方面，提升设计效率和质量。',
      link: '/prompts?category=ui-design'
    },
    {
      id: 'user-research',
      icon: 'UserGroupIcon',
      title: '深度用户研究',
      description: '系统化的用户研究方法和提示语，帮助团队更好地理解用户需求，优化产品体验。',
      link: '/prompts?category=ux-research'
    },
    {
      id: 'creative-thinking',
      icon: 'LightBulbIcon',
      title: '创意灵感激发',
      description: '激发创意思维的 Prompt 集合，突破设计瓶颈，让创意源源不断地涌现。',
      link: '/prompts?category=brainstorming'
    },
    {
      id: 'efficiency-boost',
      icon: 'ClockIcon',
      title: '效率显著提升',
      description: '经过优化的工作流程和提示语，大幅减少重复工作，让设计师专注于创意本身。',
      link: '/prompts'
    },
    {
      id: 'professional-growth',
      icon: 'ChartBarIcon',
      title: '专业技能成长',
      description: '系统化的学习路径和实践指导，帮助设计师和产品经理持续提升专业技能。',
      link: '/prompts'
    }
  ];

  const featuresToRender = features || defaultFeatures;

  // 图标映射
  const iconMap = {
    'RocketLaunchIcon': RocketLaunchIcon,
    'PaintBrushIcon': PaintBrushIcon,
    'UserGroupIcon': UserGroupIcon,
    'LightBulbIcon': LightBulbIcon,
    'ClockIcon': ClockIcon,
    'ChartBarIcon': ChartBarIcon
  };

  const getIcon = (iconName: string) => {
    return iconMap[iconName as keyof typeof iconMap] || LightBulbIcon;
  };

  return (
    <div id="features" className={`py-16 sm:py-20 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 区域标题 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            为什么选择我们的 AI 设计助手？
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            专业、高效、创新 - 让AI成为您设计工作的最佳伙伴
          </p>
        </div>

        {/* 功能网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresToRender.map((feature, index) => {
            const IconComponent = getIcon(feature.icon);
            
            return (
              <div
                key={feature.id}
                className="group relative bg-gray-50 hover:bg-white rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-transparent hover:border-gray-200"
              >
                {/* 图标 */}
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="h-6 w-6 text-white" />
                </div>

                {/* 标题 */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>

                {/* 描述 */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>

                {/* 链接 */}
                {feature.link && (
                  <Link 
                    href={feature.link}
                    className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    了解更多
                    <svg 
                      className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                )}

                {/* 悬浮效果装饰 */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            );
          })}
        </div>

        {/* 底部行动区域 */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              准备开始您的 AI 设计之旅吗？
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              立即探索我们精心策划的 Prompt 集合，让 AI 成为您创意工作的强大助手
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/prompts"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                浏览所有 Prompt
              </Link>
              <Link
                href="/product-manager"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-blue-700 bg-white hover:bg-blue-50 border border-blue-200 rounded-lg transition-all duration-200"
              >
                针对产品经理
              </Link>
              <Link
                href="/ui-designer"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-purple-700 bg-white hover:bg-purple-50 border border-purple-200 rounded-lg transition-all duration-200"
              >
                针对UI设计师
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;