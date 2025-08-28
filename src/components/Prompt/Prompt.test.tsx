/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PromptCard from './PromptCard';
import PromptDetail from './PromptDetail';
import { testPrompts, testUtils } from '../../data/testData';

// Mock Next.js modules
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn().mockImplementation(() => Promise.resolve()),
  },
});

describe('Prompt Components', () => {
  describe('PromptCard', () => {
    const mockPrompt = testUtils.createMockPrompt({
      id: 'test-prompt-1',
      title: '测试Prompt标题',
      description: '测试Prompt描述',
      category: 'ui-design',
      level: 'intermediate',
      likes: 120,
      views: 500,
      featured: true,
      tags: ['测试', 'UI', '设计'],
      targetRole: ['ui-designer'],
      author: '测试作者'
    });

    const defaultProps = {
      prompt: mockPrompt,
      onPromptClick: jest.fn(),
      onLike: jest.fn(),
      onShare: jest.fn()
    };

    beforeEach(() => {
      jest.clearAllMocks();
    });

    test('应该渲染基本信息', () => {
      render(<PromptCard {...defaultProps} />);

      expect(screen.getByText('测试Prompt标题')).toBeInTheDocument();
      expect(screen.getByText('测试Prompt描述')).toBeInTheDocument();
      expect(screen.getByText('测试作者')).toBeInTheDocument();
    });

    test('应该显示分类和等级标签', () => {
      render(<PromptCard {...defaultProps} />);

      expect(screen.getByText('UI设计')).toBeInTheDocument();
      expect(screen.getByText('🟡 中级')).toBeInTheDocument();
    });

    test('应该显示统计信息', () => {
      render(<PromptCard {...defaultProps} />);

      expect(screen.getByText('120')).toBeInTheDocument(); // likes
      expect(screen.getByText('500')).toBeInTheDocument(); // views
    });

    test('应该显示热门和精选标签', () => {
      render(<PromptCard {...defaultProps} />);

      expect(screen.getByText('🔥 热门')).toBeInTheDocument(); // likes > 100
      expect(screen.getByText('⭐ 精选')).toBeInTheDocument(); // featured: true
    });

    test('应该显示标签', () => {
      render(<PromptCard {...defaultProps} />);

      expect(screen.getByText('测试')).toBeInTheDocument();
      expect(screen.getByText('UI')).toBeInTheDocument();
      expect(screen.getByText('设计')).toBeInTheDocument();
    });

    test('应该处理卡片点击', () => {
      const mockOnPromptClick = jest.fn();
      render(<PromptCard {...defaultProps} onPromptClick={mockOnPromptClick} />);

      const card = screen.getByText('测试Prompt标题').closest('div');
      if (card) {
        fireEvent.click(card);
        expect(mockOnPromptClick).toHaveBeenCalledWith('test-prompt-1');
      }
    });

    test('应该处理点赞点击', () => {
      const mockOnLike = jest.fn();
      render(<PromptCard {...defaultProps} onLike={mockOnLike} />);

      const likeButtons = screen.getAllByTitle('点赞');
      fireEvent.click(likeButtons[0]);
      expect(mockOnLike).toHaveBeenCalledWith('test-prompt-1');
    });

    test('应该处理分享点击', () => {
      const mockOnShare = jest.fn();
      render(<PromptCard {...defaultProps} onShare={mockOnShare} />);

      const shareButton = screen.getByTitle('分享');
      fireEvent.click(shareButton);
      expect(mockOnShare).toHaveBeenCalledWith('test-prompt-1');
    });

    test('应该支持不同的变体', () => {
      const { rerender } = render(<PromptCard {...defaultProps} variant="compact" />);
      
      // compact 变体不应该显示作者信息
      expect(screen.queryByText('作者:')).not.toBeInTheDocument();

      rerender(<PromptCard {...defaultProps} variant="detailed" />);
      
      // detailed 变体应该显示更多信息
      expect(screen.getByText('作者:')).toBeInTheDocument();
    });

    test('应该支持隐藏操作按钮', () => {
      render(<PromptCard {...defaultProps} showActions={false} />);

      expect(screen.queryByTitle('点赞')).not.toBeInTheDocument();
      expect(screen.queryByTitle('分享')).not.toBeInTheDocument();
    });

    test('应该显示目标角色', () => {
      render(<PromptCard {...defaultProps} />);

      expect(screen.getByText('👤 UI设计师')).toBeInTheDocument();
    });

    test('应该正确处理按钮点击不触发卡片点击', () => {
      const mockOnPromptClick = jest.fn();
      const mockOnLike = jest.fn();
      
      render(
        <PromptCard 
          {...defaultProps} 
          onPromptClick={mockOnPromptClick}
          onLike={mockOnLike}
        />
      );

      // 点击点赞按钮不应该触发卡片点击
      const likeButton = screen.getAllByTitle('点赞')[0];
      fireEvent.click(likeButton);
      
      expect(mockOnLike).toHaveBeenCalledWith('test-prompt-1');
      expect(mockOnPromptClick).not.toHaveBeenCalled();
    });
  });

  describe('PromptDetail', () => {
    const mockPrompt = testUtils.createMockPrompt({
      id: 'detail-prompt-1',
      title: '详情测试Prompt',
      description: '详情测试描述',
      content: '这是测试的Prompt内容\n支持多行文本',
      category: 'prototype-design',
      level: 'advanced',
      likes: 85,
      views: 1200,
      featured: false,
      tags: ['原型', '测试', '详情'],
      targetRole: ['product-manager'],
      useCase: ['wireframing', 'mockup'],
      author: '详情测试作者',
      example: {
        input: '测试输入示例',
        output: '测试输出示例'
      }
    });

    const defaultProps = {
      prompt: mockPrompt,
      relatedPrompts: [testPrompts[0]],
      onLike: jest.fn(),
      onShare: jest.fn(),
      onCopyContent: jest.fn()
    };

    beforeEach(() => {
      jest.clearAllMocks();
      (navigator.clipboard.writeText as jest.Mock).mockClear();
    });

    test('应该渲染完整的Prompt信息', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('详情测试Prompt')).toBeInTheDocument();
      expect(screen.getByText('详情测试描述')).toBeInTheDocument();
      // 使用更宽泛的匹配
      expect(screen.getByText(/作者.*详情测试作者/)).toBeInTheDocument();
    });

    test('应该显示统计信息', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('1200 次查看')).toBeInTheDocument();
      expect(screen.getByText('85 次点赞')).toBeInTheDocument();
    });

    test('应该显示分类和等级信息', () => {
      render(<PromptDetail {...defaultProps} />);

      // 使用更具体的选择器
      const categoryElements = screen.getAllByText('原型设计');
      expect(categoryElements.length).toBeGreaterThan(0);
      
      const levelElements = screen.getAllByText(/🔴.*高级/);
      expect(levelElements.length).toBeGreaterThan(0);
    });

    test('应该显示目标角色和使用场景', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('👤 产品经理')).toBeInTheDocument();
      expect(screen.getByText('线框图')).toBeInTheDocument();
      expect(screen.getByText('模型设计')).toBeInTheDocument();
    });

    test('应该显示标签', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('原型')).toBeInTheDocument();
      expect(screen.getByText('测试')).toBeInTheDocument();
      expect(screen.getByText('详情')).toBeInTheDocument();
    });

    test('应该显示Prompt内容', () => {
      render(<PromptDetail {...defaultProps} />);

      // 用正则表达式来匹配包含该文本的元素
      expect(screen.getByText(/这是测试的Prompt内容/)).toBeInTheDocument();
      expect(screen.getByText(/支持多行文本/)).toBeInTheDocument();
    });

    test('应该显示使用示例', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('测试输入示例')).toBeInTheDocument();
      expect(screen.getByText('测试输出示例')).toBeInTheDocument();
    });

    test('应该处理复制内容功能', async () => {
      render(<PromptDetail {...defaultProps} />);

      const copyButton = screen.getByText('复制内容');
      fireEvent.click(copyButton);

      await waitFor(() => {
        expect(navigator.clipboard.writeText).toHaveBeenCalledWith(mockPrompt.content);
        expect(screen.getByText('已复制')).toBeInTheDocument();
        expect(defaultProps.onCopyContent).toHaveBeenCalledWith(mockPrompt.content);
      });
    });

    test('应该处理点赞功能', () => {
      render(<PromptDetail {...defaultProps} />);

      // 默认状态下，likes < 50，所以显示“点赞”
      // 但我们的mockPrompt likes是85，所以isLiked=true，显示“已点赞”
      const likeButton = screen.getByText('已点赞');
      fireEvent.click(likeButton);

      expect(defaultProps.onLike).toHaveBeenCalledWith('detail-prompt-1');
      // 点击后状态切换为“点赞”
      expect(screen.getByText('点赞')).toBeInTheDocument();
    });

    test('应该处理分享功能', async () => {
      // Mock navigator.share
      const mockShare = jest.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'share', {
        value: mockShare,
        configurable: true
      });

      const mockOnShare = jest.fn();
      render(<PromptDetail {...defaultProps} onShare={mockOnShare} />);

      const shareButton = screen.getByText('分享');
      fireEvent.click(shareButton);

      // 等待异步操作完成
      await waitFor(() => {
        expect(mockOnShare).toHaveBeenCalledWith('detail-prompt-1');
      });
    });

    test('应该显示相关推荐', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('🔍 相关推荐')).toBeInTheDocument();
      // 检查第一个相关Prompt的标题是否存在
      const relatedPromptTitles = screen.getAllByText(testPrompts[0].title);
      expect(relatedPromptTitles.length).toBeGreaterThan(0);
    });

    test('应该有返回链接', () => {
      render(<PromptDetail {...defaultProps} />);

      const backLink = screen.getByText('返回 Prompt 库');
      expect(backLink.closest('a')).toHaveAttribute('href', '/prompts');
    });

    test('应该处理没有示例的情况', () => {
      const promptWithoutExample = testUtils.createMockPrompt({
        ...mockPrompt,
        example: undefined
      });

      render(<PromptDetail {...defaultProps} prompt={promptWithoutExample} />);

      expect(screen.queryByText('💡 使用示例')).not.toBeInTheDocument();
    });

    test('应该处理没有相关推荐的情况', () => {
      render(<PromptDetail {...defaultProps} relatedPrompts={[]} />);

      expect(screen.queryByText('🔍 相关推荐')).not.toBeInTheDocument();
    });

    test('应该显示元信息', () => {
      render(<PromptDetail {...defaultProps} />);

      expect(screen.getByText('创建时间:')).toBeInTheDocument();
      expect(screen.getByText('更新时间:')).toBeInTheDocument();
      expect(screen.getByText('查看次数:')).toBeInTheDocument();
      expect(screen.getByText('点赞次数:')).toBeInTheDocument();
    });
  });

  describe('Component Integration', () => {
    test('PromptCard和PromptDetail应该能够同时工作', () => {
      const mockPrompt = testPrompts[0];
      
      render(
        <div>
          <PromptCard 
            prompt={mockPrompt}
            onPromptClick={() => {}}
          />
          <PromptDetail 
            prompt={mockPrompt}
            onLike={() => {}}
            onShare={() => {}}
            onCopyContent={() => {}}
          />
        </div>
      );

      // 两个组件都应该显示相同的标题
      const titleElements = screen.getAllByText(mockPrompt.title);
      expect(titleElements.length).toBeGreaterThan(1);
    });
  });
});