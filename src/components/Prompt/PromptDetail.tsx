import React, { useState } from 'react';
import Link from 'next/link';
import { 
  HeartIcon, 
  EyeIcon, 
  ShareIcon,
  TagIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  ArrowLeftIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { PromptDetailProps } from '../../types/components';
import PromptCard from './PromptCard';

/**
 * Prompt详情页组件
 * 展示单个Prompt的完整信息和相关操作
 */
const PromptDetail: React.FC<PromptDetailProps> = ({
  prompt,
  relatedPrompts = [],
  onLike,
  onShare,
  onCopyContent,
  className = ''
}) => {
  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(prompt.likes > 50);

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

  // 获取等级信息
  const getLevelInfo = (level: string) => {
    const levelMap = {
      'beginner': { name: '入门', color: 'bg-green-100 text-green-800 border-green-200', icon: '🟢' },
      'intermediate': { name: '中级', color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: '🟡' },
      'advanced': { name: '高级', color: 'bg-red-100 text-red-800 border-red-200', icon: '🔴' }
    };
    return levelMap[level as keyof typeof levelMap] || { 
      name: level, 
      color: 'bg-gray-100 text-gray-800 border-gray-200', 
      icon: '⚪' 
    };
  };

  // 获取使用场景显示名称
  const getUseCaseName = (useCase: string) => {
    const useCaseMap: Record<string, string> = {
      'brainstorming': '头脑风暴',
      'wireframing': '线框图',
      'mockup': '模型设计',
      'presentation': '演示文稿',
      'documentation': '文档撰写',
      'user-story': '用户故事',
      'requirement': '需求分析',
      'testing': '测试设计'
    };
    return useCaseMap[useCase] || useCase;
  };

  // 获取目标角色显示名称
  const getRoleName = (role: string) => {
    const roleMap: Record<string, string> = {
      'product-manager': '产品经理',
      'ui-designer': 'UI设计师',
      'general': '通用'
    };
    return roleMap[role] || role;
  };

  // 复制内容
  const handleCopyContent = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      
      if (onCopyContent) {
        onCopyContent(prompt.content);
      }
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  // 处理点赞
  const handleLike = () => {
    setIsLiked(!isLiked);
    if (onLike) {
      onLike(prompt.id);
    }
  };

  // 处理分享
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: prompt.title,
          text: prompt.description,
          url: window.location.href
        });
      } else {
        // 降级处理：复制链接
        await navigator.clipboard.writeText(window.location.href);
        alert('链接已复制到剪贴板');
      }
      
      if (onShare) {
        onShare(prompt.id);
      }
    } catch (err) {
      console.error('分享失败:', err);
    }
  };

  const levelInfo = getLevelInfo(prompt.level);
  const isPopular = prompt.likes > 100;

  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      {/* 返回按钮 */}
      <div className="mb-6">
        <Link
          href="/prompts"
          className="inline-flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          返回 Prompt 库
        </Link>
      </div>

      {/* 主要内容区域 */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* 头部信息 */}
        <div className="relative bg-gradient-to-r from-blue-50 to-purple-50 p-8 border-b border-gray-200">
          {/* 流行和精选标签 */}
          <div className="absolute top-4 right-4 flex space-x-2">
            {isPopular && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-orange-400 to-pink-400 text-white">
                🔥 热门
              </span>
            )}
            {prompt.featured && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                ⭐ 精选
              </span>
            )}
          </div>

          {/* 分类和等级标签 */}
          <div className="flex flex-wrap gap-3 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 border border-blue-200">
              {getCategoryName(prompt.category)}
            </span>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${levelInfo.color}`}>
              {levelInfo.icon} {levelInfo.name}
            </span>
          </div>

          {/* 标题 */}
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {prompt.title}
          </h1>

          {/* 描述 */}
          <p className="text-lg text-gray-700 mb-6 leading-relaxed max-w-3xl">
            {prompt.description}
          </p>

          {/* 统计信息和操作按钮 */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <EyeIcon className="h-5 w-5" />
                <span>{prompt.views} 次查看</span>
              </div>
              <div className="flex items-center space-x-2">
                {isLiked ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
                <span>{prompt.likes} 次点赞</span>
              </div>
              <div className="text-gray-500">
                作者: {prompt.author}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleLike}
                className={`inline-flex items-center px-4 py-2 rounded-lg border transition-colors ${
                  isLiked
                    ? 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {isLiked ? (
                  <HeartSolidIcon className="h-4 w-4 mr-2" />
                ) : (
                  <HeartIcon className="h-4 w-4 mr-2" />
                )}
                {isLiked ? '已点赞' : '点赞'}
              </button>
              
              <button
                onClick={handleShare}
                className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <ShareIcon className="h-4 w-4 mr-2" />
                分享
              </button>
            </div>
          </div>
        </div>

        {/* 详细信息 */}
        <div className="p-8">
          {/* 目标角色和使用场景 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🎯 适用角色</h3>
              <div className="flex flex-wrap gap-2">
                {prompt.targetRole.map((role, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700 border border-purple-200"
                  >
                    👤 {getRoleName(role)}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">🛠️ 使用场景</h3>
              <div className="flex flex-wrap gap-2">
                {prompt.useCase.map((useCase, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-700 border border-green-200"
                  >
                    {getUseCaseName(useCase)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 标签 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">🏷️ 相关标签</h3>
            <div className="flex flex-wrap gap-2">
              {prompt.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 border border-gray-200"
                >
                  <TagIcon className="h-4 w-4 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Prompt内容 */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <SparklesIcon className="h-5 w-5 mr-2 text-blue-500" />
                Prompt 内容
              </h3>
              <button
                onClick={handleCopyContent}
                className={`inline-flex items-center px-4 py-2 rounded-lg border transition-all duration-200 ${
                  copied
                    ? 'bg-green-50 border-green-200 text-green-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-4 w-4 mr-2" />
                    已复制
                  </>
                ) : (
                  <>
                    <ClipboardDocumentIcon className="h-4 w-4 mr-2" />
                    复制内容
                  </>
                )}
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed font-mono">
                {prompt.content}
              </pre>
            </div>
          </div>

          {/* 示例（如果有） */}
          {prompt.example && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">💡 使用示例</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">输入示例：</h4>
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <p className="text-sm text-gray-800">{prompt.example.input}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">输出示例：</h4>
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <p className="text-sm text-gray-800">{prompt.example.output}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 元信息 */}
          <div className="pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">创建时间:</span>
                <div>{new Date(prompt.createdAt).toLocaleDateString()}</div>
              </div>
              <div>
                <span className="font-medium">更新时间:</span>
                <div>{new Date(prompt.updatedAt).toLocaleDateString()}</div>
              </div>
              <div>
                <span className="font-medium">查看次数:</span>
                <div>{prompt.views}</div>
              </div>
              <div>
                <span className="font-medium">点赞次数:</span>
                <div>{prompt.likes}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 相关推荐 */}
      {relatedPrompts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🔍 相关推荐</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPrompts.map((relatedPrompt) => (
              <PromptCard
                key={relatedPrompt.id}
                prompt={relatedPrompt}
                variant="compact"
                onPromptClick={(id) => {
                  // 导航到新的prompt详情页
                  window.location.href = `/prompts/${id}`;
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PromptDetail;