import React from 'react';
import Link from 'next/link';
import { 
  HeartIcon, 
  EyeIcon, 
  ShareIcon,
  TagIcon,
  StarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { PromptCardProps } from '../../types/components';

/**
 * Prompt卡片组件
 * 用于展示单个Prompt的基本信息和交互操作
 */
const PromptCard: React.FC<PromptCardProps> = ({
  prompt,
  variant = 'default',
  showActions = true,
  onPromptClick,
  onLike,
  onShare,
  className = ''
}) => {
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
      'beginner': { name: '入门', color: 'bg-green-100 text-green-800', icon: '🟢' },
      'intermediate': { name: '中级', color: 'bg-yellow-100 text-yellow-800', icon: '🟡' },
      'advanced': { name: '高级', color: 'bg-red-100 text-red-800', icon: '🔴' }
    };
    return levelMap[level as keyof typeof levelMap] || { 
      name: level, 
      color: 'bg-gray-100 text-gray-800', 
      icon: '⚪' 
    };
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

  // 处理卡片点击
  const handleCardClick = (e: React.MouseEvent) => {
    // 如果点击的是按钮或链接，不触发卡片点击
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) {
      return;
    }
    
    if (onPromptClick) {
      onPromptClick(prompt.id);
    }
  };

  // 处理点赞
  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onLike) {
      onLike(prompt.id);
    }
  };

  // 处理分享
  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onShare) {
      onShare(prompt.id);
    }
  };

  const levelInfo = getLevelInfo(prompt.level);
  const isPopular = prompt.likes > 100;
  const isLiked = prompt.likes > 50; // 简单的点赞状态判断

  // 根据variant设置样式
  const getCardStyles = () => {
    switch (variant) {
      case 'compact':
        return 'p-4';
      case 'detailed':
        return 'p-6';
      default:
        return 'p-5';
    }
  };

  return (
    <div
      className={`group bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden ${getCardStyles()} ${className}`}
      onClick={handleCardClick}
    >
      {/* 流行标签 */}
      {isPopular && (
        <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-400 to-pink-400 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
          🔥 热门
        </div>
      )}

      {/* 精选标签 */}
      {prompt.featured && (
        <div className="absolute top-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg">
          ⭐ 精选
        </div>
      )}

      {/* 头部标签区域 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {/* 分类标签 */}
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {getCategoryName(prompt.category)}
          </span>
          {/* 等级标签 */}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${levelInfo.color}`}>
            {levelInfo.icon} {levelInfo.name}
          </span>
        </div>
        {variant !== 'compact' && (
          <div className="flex items-center text-xs text-gray-500">
            <ClockIcon className="h-3 w-3 mr-1" />
            {new Date(prompt.updatedAt).toLocaleDateString()}
          </div>
        )}
      </div>

      {/* 标题 */}
      <h3 className={`font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2 ${
        variant === 'compact' ? 'text-base' : 'text-lg'
      }`}>
        {prompt.title}
      </h3>

      {/* 描述 */}
      <p className={`text-gray-600 mb-4 leading-relaxed ${
        variant === 'compact' 
          ? 'text-sm line-clamp-2' 
          : variant === 'detailed'
          ? 'line-clamp-4'
          : 'text-sm line-clamp-3'
      }`}>
        {prompt.description}
      </p>

      {/* 目标角色 */}
      {variant !== 'compact' && (
        <div className="flex flex-wrap gap-1 mb-3">
          {prompt.targetRole.map((role, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-md"
            >
              👤 {getRoleName(role)}
            </span>
          ))}
        </div>
      )}

      {/* 标签 */}
      {variant !== 'compact' && (
        <div className="flex flex-wrap gap-2 mb-4">
          {prompt.tags.slice(0, variant === 'detailed' ? 5 : 3).map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
            >
              <TagIcon className="h-3 w-3 mr-1" />
              {tag}
            </span>
          ))}
          {prompt.tags.length > (variant === 'detailed' ? 5 : 3) && (
            <span className="text-xs text-gray-500">
              +{prompt.tags.length - (variant === 'detailed' ? 5 : 3)} 更多
            </span>
          )}
        </div>
      )}

      {/* 底部信息和操作 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          {/* 点赞数 */}
          <div className="flex items-center space-x-1">
            {isLiked ? (
              <HeartSolidIcon className="h-4 w-4 text-red-500" />
            ) : (
              <HeartIcon className="h-4 w-4" />
            )}
            <span>{prompt.likes}</span>
          </div>
          {/* 查看数 */}
          <div className="flex items-center space-x-1">
            <EyeIcon className="h-4 w-4" />
            <span>{prompt.views}</span>
          </div>
        </div>

        {/* 操作按钮 */}
        {showActions && (
          <div className="flex items-center space-x-2">
            <button
              onClick={handleLike}
              className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${
                isLiked ? 'text-red-500 hover:text-red-600' : 'text-gray-400 hover:text-red-500'
              }`}
              title="点赞"
            >
              {isLiked ? (
                <HeartSolidIcon className="h-4 w-4" />
              ) : (
                <HeartIcon className="h-4 w-4" />
              )}
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full text-gray-400 hover:text-blue-500 hover:bg-gray-100 transition-colors"
              title="分享"
            >
              <ShareIcon className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* 作者信息 */}
      {variant !== 'compact' && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">
              作者: <span className="font-medium text-gray-700">{prompt.author}</span>
            </div>
            <Link
              href={`/prompts/${prompt.id}`}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              查看详情 →
            </Link>
          </div>
        </div>
      )}

      {/* 悬浮效果 */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
};

export default PromptCard;