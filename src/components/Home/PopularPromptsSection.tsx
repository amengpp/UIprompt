import React from 'react';
import Link from 'next/link';
import { 
  HeartIcon, 
  EyeIcon, 
  ArrowRightIcon,
  StarIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { PopularPromptsSectionProps } from '../../types/components';
import { Prompt } from '../../types';

/**
 * 热门Prompt区域组件
 * 展示最受欢迎和推荐的Prompt内容
 */
const PopularPromptsSection: React.FC<PopularPromptsSectionProps> = ({
  prompts,
  onPromptClick,
  onViewAll,
  className = ''
}) => {
  // 处理Prompt点击
  const handlePromptClick = (promptId: string) => {
    if (onPromptClick) {
      onPromptClick(promptId);
    }
  };

  // 处理查看全部
  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
    }
  };

  // 获取分类显示名称
  const getCategoryName = (category: string) => {
    const categoryMap: Record<string, string> = {
      'prototype-design': '原型设计',
      'ui-design': 'UI设计',
      'ux-research': '用户研究',
      'product-strategy': '产品策略',
      'design-system': '设计系统',
      'interaction-design': '交互设计',
      'visual-design': '视觉设计',
      'user-interface': '用户界面'
    };
    return categoryMap[category] || category;
  };

  // 获取等级显示名称和样式
  const getLevelInfo = (level: string) => {
    const levelMap = {
      'beginner': { name: '入门', color: 'bg-green-100 text-green-800' },
      'intermediate': { name: '中级', color: 'bg-yellow-100 text-yellow-800' },
      'advanced': { name: '高级', color: 'bg-red-100 text-red-800' }
    };
    return levelMap[level as keyof typeof levelMap] || { name: level, color: 'bg-gray-100 text-gray-800' };
  };

  return (
    <div className={`py-16 sm:py-20 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 区域标题 */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              🔥 热门推荐 Prompt
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              精选最受欢迎的高质量 Prompt，经过社区验证，立即使用提升您的设计效率
            </p>
          </div>
          <div className="hidden lg:block">
            <button
              onClick={handleViewAll}
              className="inline-flex items-center px-6 py-3 text-base font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              查看全部
              <ArrowRightIcon className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Prompt卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {prompts.map((prompt, index) => {
            const levelInfo = getLevelInfo(prompt.level);
            const isPopular = prompt.likes > 100;

            return (
              <div
                key={prompt.id}
                className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden"
                onClick={() => handlePromptClick(prompt.id)}
              >
                {/* 流行标签 */}
                {isPopular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-400 to-pink-400 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    🔥 热门
                  </div>
                )}

                {/* 特色标签 */}
                {prompt.featured && (
                  <div className="absolute top-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg">
                    ⭐ 精选
                  </div>
                )}

                {/* 分类和等级标签 */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {getCategoryName(prompt.category)}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${levelInfo.color}`}>
                    {levelInfo.name}
                  </span>
                </div>

                {/* 标题 */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {prompt.title}
                </h3>

                {/* 描述 */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                  {prompt.description}
                </p>

                {/* 标签 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {prompt.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
                    >
                      <TagIcon className="h-3 w-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                  {prompt.tags.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{prompt.tags.length - 3} 更多
                    </span>
                  )}
                </div>

                {/* 统计信息和作者 */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      {prompt.likes > 50 ? (
                        <HeartSolidIcon className="h-4 w-4 text-red-500" />
                      ) : (
                        <HeartIcon className="h-4 w-4" />
                      )}
                      <span>{prompt.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <EyeIcon className="h-4 w-4" />
                      <span>{prompt.views}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{prompt.author}</p>
                  </div>
                </div>

                {/* 悬浮效果 */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            );
          })}
        </div>

        {/* 移动端查看全部按钮 */}
        <div className="lg:hidden text-center">
          <button
            onClick={handleViewAll}
            className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            查看所有 Prompt
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </button>
        </div>

        {/* 底部统计和行动区域 */}
        <div className="mt-16 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* 统计信息 */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                🎯 数据说明一切
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">87+</div>
                  <div className="text-sm text-gray-600">精选 Prompt</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-green-600">25K+</div>
                  <div className="text-sm text-gray-600">使用次数</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">95%</div>
                  <div className="text-sm text-gray-600">满意度</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">8</div>
                  <div className="text-sm text-gray-600">专业分类</div>
                </div>
              </div>
            </div>

            {/* 行动区域 */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                准备开始您的创意之旅？
              </h3>
              <p className="text-gray-600 mb-6">
                加入数千名设计师和产品经理的行列，
                让AI成为您创意工作的得力助手。
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/prompts"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg transition-all duration-200"
                >
                  立即开始
                </Link>
                <Link
                  href="/product-manager"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-blue-700 bg-white hover:bg-blue-50 border border-blue-200 rounded-lg transition-all duration-200"
                >
                  了解更多
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularPromptsSection;