'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '../../components/Layout/MainLayout';
import PromptCard from '../../components/Prompt/PromptCard';
import { 
  mockPrompts, 
  mockCategories, 
  getPromptsByCategory,
  searchPrompts 
} from '../../data/mockData';
import { PromptCategory, Prompt } from '../../types';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  TagIcon,
  SparklesIcon,
  AdjustmentsHorizontalIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

export default function PromptsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | 'all'>('all');
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [selectedRole, setSelectedRole] = useState<'all' | 'product-manager' | 'ui-designer'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'likes'>('newest');

  // 计算过滤后的Prompt
  const filteredPrompts = useMemo(() => {
    let results = [...mockPrompts];

    // 搜索过滤
    if (searchQuery.trim()) {
      results = searchPrompts(searchQuery.trim());
    }

    // 分类过滤
    if (selectedCategory !== 'all') {
      results = results.filter(prompt => prompt.category === selectedCategory);
    }

    // 等级过滤
    if (selectedLevel !== 'all') {
      results = results.filter(prompt => prompt.level === selectedLevel);
    }

    // 角色过滤
    if (selectedRole !== 'all') {
      results = results.filter(prompt => prompt.targetRole.includes(selectedRole));
    }

    // 排序
    switch (sortBy) {
      case 'popular':
        results.sort((a, b) => b.views - a.views);
        break;
      case 'likes':
        results.sort((a, b) => b.likes - a.likes);
        break;
      case 'newest':
      default:
        results.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        break;
    }

    return results;
  }, [searchQuery, selectedCategory, selectedLevel, selectedRole, sortBy]);

  // 处理Prompt点击
  const handlePromptClick = (promptId: string) => {
    router.push(`/prompts/${promptId}`);
  };

  // 清除所有过滤器
  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLevel('all');
    setSelectedRole('all');
    setSortBy('newest');
  };

  // 活跃过滤器数量
  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedLevel !== 'all',
    selectedRole !== 'all',
    searchQuery.trim()
  ].filter(Boolean).length;

  return (
    <MainLayout
      title="Prompt 库"
      description="浏览所有AI设计Prompt，找到最适合您工作流程的专业提示语"
    >
      <div className="min-h-screen bg-gray-50">
        {/* 页面头部 */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Prompt 库
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                精心策划的专业AI设计提示语集合，覆盖产品设计全流程。
                从原型设计到用户研究，从视觉设计到产品策略，找到最适合您的Prompt。
              </p>
            </div>

            {/* 搜索框 */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="搜索Prompt、标签或描述..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* 侧边栏过滤器 */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">筛选</h3>
                  <div className="flex items-center gap-2">
                    {activeFiltersCount > 0 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {activeFiltersCount}
                      </span>
                    )}
                    <button
                      onClick={() => setShowFilters(!showFilters)}
                      className="lg:hidden p-1 text-gray-400 hover:text-gray-600"
                    >
                      <FunnelIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className={`space-y-6 ${showFilters || 'hidden lg:block'}`}>
                  {/* 分类筛选 */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">分类</h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === 'all'}
                          onChange={() => setSelectedCategory('all')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">全部 ({mockPrompts.length})</span>
                      </label>
                      {mockCategories.map(category => (
                        <label key={category.id} className="flex items-center">
                          <input
                            type="radio"
                            name="category"
                            checked={selectedCategory === category.id}
                            onChange={() => setSelectedCategory(category.id)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="ml-3 text-sm text-gray-700 flex items-center">
                            <span className="mr-1">{category.icon}</span>
                            {category.name} ({category.promptCount})
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 难度等级 */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">难度等级</h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="level"
                          checked={selectedLevel === 'all'}
                          onChange={() => setSelectedLevel('all')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">全部</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="level"
                          checked={selectedLevel === 'beginner'}
                          onChange={() => setSelectedLevel('beginner')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700 flex items-center">
                          🟢 入门
                        </span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="level"
                          checked={selectedLevel === 'intermediate'}
                          onChange={() => setSelectedLevel('intermediate')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700 flex items-center">
                          🟡 中级
                        </span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="level"
                          checked={selectedLevel === 'advanced'}
                          onChange={() => setSelectedLevel('advanced')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700 flex items-center">
                          🔴 高级
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* 目标角色 */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">目标角色</h4>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="role"
                          checked={selectedRole === 'all'}
                          onChange={() => setSelectedRole('all')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">全部</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="role"
                          checked={selectedRole === 'product-manager'}
                          onChange={() => setSelectedRole('product-manager')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">👨‍💼 产品经理</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="role"
                          checked={selectedRole === 'ui-designer'}
                          onChange={() => setSelectedRole('ui-designer')}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">🎨 UI设计师</span>
                      </label>
                    </div>
                  </div>

                  {/* 清除过滤器 */}
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <XMarkIcon className="h-4 w-4 mr-2" />
                      清除筛选
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 主内容区域 */}
            <div className="lg:col-span-3 mt-8 lg:mt-0">
              {/* 工具栏 */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div className="flex items-center mb-4 sm:mb-0">
                  <span className="text-sm text-gray-700">
                    共找到 <span className="font-medium">{filteredPrompts.length}</span> 个Prompt
                  </span>
                  {searchQuery && (
                    <span className="ml-2 text-sm text-gray-500">
                      包含 "{searchQuery}"
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center">
                    <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                      className="text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="newest">最新发布</option>
                      <option value="popular">最受欢迎</option>
                      <option value="likes">最多点赞</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Prompt网格 */}
              {filteredPrompts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
                  <h3 className="text-lg font-medium text-gray-900 mb-2">没有找到匹配的Prompt</h3>
                  <p className="text-gray-500 mb-4">
                    尝试调整搜索条件或清除筛选器
                  </p>
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      清除所有筛选
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}