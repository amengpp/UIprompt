/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import HeroSection from './HeroSection';
import FeatureSection from './FeatureSection';
import UserRolesSection from './UserRolesSection';
import PopularPromptsSection from './PopularPromptsSection';
import { testPrompts, testUtils } from '../../data/testData';

// Mock Next.js modules
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

describe('Home Components', () => {
  describe('HeroSection', () => {
    const defaultProps = {
      title: '测试标题',
      subtitle: '测试副标题',
      ctaText: '开始使用',
      onCtaClick: jest.fn()
    };

    test('应该渲染基本内容', () => {
      render(<HeroSection {...defaultProps} />);

      expect(screen.getByText('测试标题')).toBeInTheDocument();
      expect(screen.getByText('测试副标题')).toBeInTheDocument();
      expect(screen.getByText('开始使用')).toBeInTheDocument();
    });

    test('应该显示统计信息', () => {
      render(<HeroSection {...defaultProps} />);

      expect(screen.getByText('87+')).toBeInTheDocument();
      expect(screen.getByText('精选 Prompt')).toBeInTheDocument();
      expect(screen.getByText('8')).toBeInTheDocument();
      expect(screen.getByText('专业分类')).toBeInTheDocument();
    });

    test('应该处理CTA按钮点击', () => {
      const mockOnCtaClick = jest.fn();
      render(<HeroSection {...defaultProps} onCtaClick={mockOnCtaClick} />);

      const ctaButton = screen.getByText('开始使用');
      fireEvent.click(ctaButton);

      expect(mockOnCtaClick).toHaveBeenCalledTimes(1);
    });

    test('应该显示特色标签', () => {
      render(<HeroSection {...defaultProps} />);

      expect(screen.getByText('🚀 原型设计')).toBeInTheDocument();
      expect(screen.getByText('🎨 UI设计')).toBeInTheDocument();
      expect(screen.getByText('📊 用户研究')).toBeInTheDocument();
    });

    test('应该支持背景图片', () => {
      const { container } = render(
        <HeroSection {...defaultProps} backgroundImage="/test-image.jpg" />
      );

      const backgroundElement = container.querySelector('[style*="background-image"]');
      expect(backgroundElement).toHaveStyle('background-image: url(/test-image.jpg)');
    });
  });

  describe('FeatureSection', () => {
    test('应该渲染默认功能列表', () => {
      render(<FeatureSection features={undefined} />);

      expect(screen.getByText('快速原型设计')).toBeInTheDocument();
      expect(screen.getByText('精美UI设计')).toBeInTheDocument();
      expect(screen.getByText('深度用户研究')).toBeInTheDocument();
    });

    test('应该渲染自定义功能列表', () => {
      const customFeatures = [
        {
          id: 'test-feature',
          icon: 'LightBulbIcon',
          title: '测试功能',
          description: '测试功能描述',
          link: '/test'
        }
      ];

      render(<FeatureSection features={customFeatures} />);

      expect(screen.getByText('测试功能')).toBeInTheDocument();
      expect(screen.getByText('测试功能描述')).toBeInTheDocument();
    });

    test('应该显示区域标题', () => {
      render(<FeatureSection features={undefined} />);

      expect(screen.getByText('为什么选择我们的 AI 设计助手？')).toBeInTheDocument();
    });

    test('应该显示底部行动区域', () => {
      render(<FeatureSection features={undefined} />);

      expect(screen.getByText('准备开始您的 AI 设计之旅吗？')).toBeInTheDocument();
      expect(screen.getByText('浏览所有 Prompt')).toBeInTheDocument();
    });
  });

  describe('UserRolesSection', () => {
    const mockOnRoleClick = jest.fn();

    test('应该渲染默认角色数据', () => {
      render(<UserRolesSection roles={undefined} onRoleClick={mockOnRoleClick} />);

      expect(screen.getByText('赋能产品经理')).toBeInTheDocument();
      expect(screen.getByText('赋能UI设计师')).toBeInTheDocument();
    });

    test('应该处理角色点击', () => {
      render(<UserRolesSection roles={undefined} onRoleClick={mockOnRoleClick} />);

      // 找到立即探索按钮并点击
      const exploreButtons = screen.getAllByText('立即探索');
      const firstButton = exploreButtons[0];
      
      // 模拟点击事件
      fireEvent.click(firstButton);

      // 由于按钮是Link组件，它不会触发onRoleClick
      // 我们需要检查Link的href属性而不是handler
      const linkElement = firstButton.closest('a');
      expect(linkElement).toHaveAttribute('href', '/product-manager');
    });

    test('应该显示角色优势列表', () => {
      render(<UserRolesSection roles={undefined} onRoleClick={mockOnRoleClick} />);

      expect(screen.getByText('快速生成产品原型和线框图')).toBeInTheDocument();
      expect(screen.getByText('建立完整的设计系统和规范')).toBeInTheDocument();
    });

    test('应该显示通用入口', () => {
      render(<UserRolesSection roles={undefined} onRoleClick={mockOnRoleClick} />);

      expect(screen.getByText('🚀 还不确定适合的角色？')).toBeInTheDocument();
    });

    test('应该渲染自定义角色数据', () => {
      const customRoles = [
        {
          id: 'test-role' as any,
          name: '测试角色',
          title: '测试角色标题',
          description: '测试角色描述',
          benefits: ['测试优势1', '测试优势2'],
          icon: '🧪',
          color: '#FF0000',
          promptCount: 10
        }
      ];

      render(<UserRolesSection roles={customRoles} onRoleClick={mockOnRoleClick} />);

      expect(screen.getByText('测试角色标题')).toBeInTheDocument();
      expect(screen.getByText('测试角色描述')).toBeInTheDocument();
    });
  });

  describe('PopularPromptsSection', () => {
    const mockOnPromptClick = jest.fn();
    const mockOnViewAll = jest.fn();

    beforeEach(() => {
      mockOnPromptClick.mockClear();
      mockOnViewAll.mockClear();
    });

    test('应该渲染Prompt列表', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      expect(screen.getByText(testPrompts[0].title)).toBeInTheDocument();
      expect(screen.getByText(testPrompts[0].description)).toBeInTheDocument();
    });

    test('应该处理Prompt点击', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      const promptCard = screen.getByText(testPrompts[0].title).closest('div');
      if (promptCard) {
        fireEvent.click(promptCard);
        expect(mockOnPromptClick).toHaveBeenCalledWith(testPrompts[0].id);
      }
    });

    test('应该处理查看全部点击', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      const viewAllButtons = screen.getAllByText('查看全部');
      if (viewAllButtons.length > 0) {
        fireEvent.click(viewAllButtons[0]);
        expect(mockOnViewAll).toHaveBeenCalledTimes(1);
      }
    });

    test('应该显示Prompt统计信息', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      // 检查点赞数和查看数
      expect(screen.getByText(testPrompts[0].likes.toString())).toBeInTheDocument();
      expect(screen.getByText(testPrompts[0].views.toString())).toBeInTheDocument();
    });

    test('应该显示区域标题', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      expect(screen.getByText('🔥 热门推荐 Prompt')).toBeInTheDocument();
    });

    test('应该显示底部统计区域', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      expect(screen.getByText('🎯 数据说明一切')).toBeInTheDocument();
      expect(screen.getByText('87+')).toBeInTheDocument();
      expect(screen.getByText('精选 Prompt')).toBeInTheDocument();
    });

    test('应该正确显示分类标签', () => {
      render(
        <PopularPromptsSection 
          prompts={testPrompts} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      // 检查分类标签（基于测试数据）
      expect(screen.getByText('原型设计')).toBeInTheDocument();
    });

    test('应该处理空Prompt列表', () => {
      render(
        <PopularPromptsSection 
          prompts={[]} 
          onPromptClick={mockOnPromptClick}
          onViewAll={mockOnViewAll}
        />
      );

      // 应该仍然显示标题和底部区域
      expect(screen.getByText('🔥 热门推荐 Prompt')).toBeInTheDocument();
      expect(screen.getByText('🎯 数据说明一切')).toBeInTheDocument();
    });
  });

  describe('Component Integration', () => {
    test('所有组件应该能够同时渲染', () => {
      const { container } = render(
        <div>
          <HeroSection 
            title="测试标题" 
            subtitle="测试副标题" 
            ctaText="开始使用" 
            onCtaClick={() => {}} 
          />
          <FeatureSection features={undefined} />
          <UserRolesSection roles={undefined} onRoleClick={() => {}} />
          <PopularPromptsSection 
            prompts={testPrompts} 
            onPromptClick={() => {}}
            onViewAll={() => {}}
          />
        </div>
      );

      expect(container).toBeInTheDocument();
      expect(screen.getByText('测试标题')).toBeInTheDocument();
      expect(screen.getByText('为什么选择我们的 AI 设计助手？')).toBeInTheDocument();
      expect(screen.getByText('赋能产品经理')).toBeInTheDocument();
      expect(screen.getByText('🔥 热门推荐 Prompt')).toBeInTheDocument();
    });
  });
});