'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import MainLayout from '../../../components/Layout/MainLayout';
import PromptCard from '../../../components/Prompt/PromptCard';
import { 
  mockPrompts, 
  mockCategories, 
  getPromptById,
  getPromptsByCategory,
  getCategoryById 
} from '../../../data/mockData';
import { Prompt } from '../../../types';
import { 
  HeartIcon, 
  EyeIcon, 
  ShareIcon,
  TagIcon,
  ClockIcon,
  DocumentDuplicateIcon,
  ChevronLeftIcon,
  SparklesIcon,
  UserIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

export default function PromptDetailPage() {
  const router = useRouter();
  const params = useParams();
  const promptId = params?.id as string;
  
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [relatedPrompts, setRelatedPrompts] = useState<Prompt[]>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    if (promptId) {
      // 获取Prompt详情
      const foundPrompt = getPromptById(promptId);
      if (foundPrompt) {
        setPrompt(foundPrompt);
        setLikes(foundPrompt.likes);
        setIsLiked(foundPrompt.likes > 50); // 简单的点赞状态判断
        
        // 获取相关Prompt
        const related = getPromptsByCategory(foundPrompt.category)
          .filter(p => p.id !== promptId)
          .slice(0, 3);
        setRelatedPrompts(related);
      }
    }
  }, [promptId]);

  if (!prompt) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Prompt未找到</h1>
            <p className="text-gray-600 mb-8">抱歉，您访问的Prompt不存在或已被删除。</p>
            <button
              onClick={() => router.push('/prompts')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              返回Prompt库
            </button>
          </div>
        </div>
      </MainLayout>
    );
  }

  const category = getCategoryById(prompt.category);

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

  // 处理点赞
  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  // 处理复制
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  // 处理分享
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: prompt.title,
          text: prompt.description,
          url: window.location.href,
        });
      } catch (err) {
        console.error('分享失败:', err);
      }
    } else {
      // 回退到复制链接
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('链接已复制到剪贴板');
      } catch (err) {
        console.error('复制链接失败:', err);
      }
    }
  };

  const levelInfo = getLevelInfo(prompt.level);

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50">
        {/* 返回导航 */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ChevronLeftIcon className="h-5 w-5 mr-2" />
              返回
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* 主要内容区域 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {/* 头部信息 */}
            <div className="px-8 py-6 border-b border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  {/* 标签区域 */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {getCategoryName(prompt.category)}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${levelInfo.color}`}>
                      {levelInfo.icon} {levelInfo.name}
                    </span>
                    {prompt.featured && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                        ⭐ 精选
                      </span>
                    )}
                  </div>

                  {/* 标题 */}
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">
                    {prompt.title}
                  </h1>

                  {/* 描述 */}
                  <p className="text-lg text-gray-600 leading-relaxed mb-4">
                    {prompt.description}
                  </p>

                  {/* 元信息 */}
                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center">
                      <UserIcon className="h-4 w-4 mr-1" />
                      {prompt.author}
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      {new Date(prompt.updatedAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <EyeIcon className="h-4 w-4 mr-1" />
                      {prompt.views.toLocaleString()} 次查看
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex items-center gap-3 ml-6">
                  <button
                    onClick={handleLike}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      isLiked 
                        ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {isLiked ? (
                      <HeartSolidIcon className="h-5 w-5" />
                    ) : (
                      <HeartIcon className="h-5 w-5" />
                    )}
                    {likes}
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    <ShareIcon className="h-5 w-5" />
                    分享
                  </button>
                </div>
              </div>

              {/* 目标角色 */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-medium text-gray-700">适用角色：</span>
                {prompt.targetRole.map((role, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-md"
                  >
                    👤 {getRoleName(role)}
                  </span>
                ))}
              </div>

              {/* 标签 */}
              <div className="flex flex-wrap gap-2">
                {prompt.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md"
                  >
                    <TagIcon className="h-3 w-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Prompt内容 */}
            <div className="px-8 py-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Prompt内容</h2>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    isCopied 
                      ? 'bg-green-50 text-green-600' 
                      : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                  }`}
                >
                  <DocumentDuplicateIcon className="h-5 w-5" />
                  {isCopied ? '已复制' : '复制内容'}
                </button>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-blue-500">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 leading-relaxed font-mono">
                  {prompt.content}
                </pre>
              </div>
            </div>

            {/* 使用示例 */}
            {prompt.example && (
              <div className="px-8 py-6 border-t border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">使用示例</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">输入示例：</h3>
                    <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
                      <p className="text-sm text-gray-800">{prompt.example.input}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">预期输出：</h3>
                    <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-400">
                      <p className="text-sm text-gray-800">{prompt.example.output}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 使用场景 */}
            <div className="px-8 py-6 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">适用场景</h2>
              <div className="flex flex-wrap gap-2">
                {prompt.useCase.map((useCase, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-lg"
                  >
                    <SparklesIcon className="h-4 w-4 mr-1" />
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 相关推荐 */}
          {relatedPrompts.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">相关推荐</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPrompts.map(relatedPrompt => (
                  <PromptCard
                    key={relatedPrompt.id}
                    prompt={relatedPrompt}
                    onPromptClick={(id) => router.push(`/prompts/${id}`)}
                    variant="compact"
                  />
                ))}
              </div>
            </div>
          )}

          {/* 浏览更多 */}
          <div className="mt-12 text-center">
            <button
              onClick={() => router.push('/prompts')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              浏览更多Prompt
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}