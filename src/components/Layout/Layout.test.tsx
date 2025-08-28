/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MainLayout from './MainLayout';
import Navigation from './Navigation';
import Footer from './Footer';

// Mock Next.js modules
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  );
});

jest.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('Layout Components', () => {
  describe('MainLayout', () => {
    test('应该正确渲染基本布局结构', () => {
      render(
        <MainLayout>
          <div data-testid="content">测试内容</div>
        </MainLayout>
      );

      expect(screen.getByTestId('content')).toBeInTheDocument();
      expect(screen.getByText('测试内容')).toBeInTheDocument();
    });

    test('应该显示标题和描述', () => {
      const title = '测试标题';
      const description = '测试描述';

      render(
        <MainLayout title={title} description={description}>
          <div>内容</div>
        </MainLayout>
      );

      expect(screen.getByText(title)).toBeInTheDocument();
      expect(screen.getByText(description)).toBeInTheDocument();
    });

    test('应该根据props控制导航和页脚的显示', () => {
      const { rerender } = render(
        <MainLayout showNavigation={false} showFooter={false}>
          <div>内容</div>
        </MainLayout>
      );

      // 不应该显示导航和页脚
      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();

      rerender(
        <MainLayout showNavigation={true} showFooter={true}>
          <div>内容</div>
        </MainLayout>
      );

      // 应该显示导航
      expect(screen.getByRole('navigation')).toBeInTheDocument();
    });

    test('应该应用自定义className', () => {
      const customClass = 'custom-layout-class';
      const { container } = render(
        <MainLayout className={customClass}>
          <div>内容</div>
        </MainLayout>
      );

      expect(container.firstChild).toHaveClass(customClass);
    });
  });

  describe('Navigation', () => {
    test('应该显示网站logo和品牌名称', () => {
      render(<Navigation />);
      
      expect(screen.getByText('AI设计Prompt集合')).toBeInTheDocument();
      expect(screen.getByText('🤖')).toBeInTheDocument();
    });

    test('应该显示所有导航菜单项', () => {
      render(<Navigation />);
      
      const menuItems = ['首页', '产品经理', 'UI设计师', 'Prompt库'];
      menuItems.forEach(item => {
        expect(screen.getByText(item)).toBeInTheDocument();
      });
    });

    test('应该显示搜索框', () => {
      render(<Navigation />);
      
      const searchInputs = screen.getAllByPlaceholderText('搜索Prompt...');
      expect(searchInputs.length).toBeGreaterThan(0);
    });

    test('应该处理搜索提交', () => {
      const mockOnSearchSubmit = jest.fn();
      render(<Navigation onSearchSubmit={mockOnSearchSubmit} />);
      
      const searchInputs = screen.getAllByPlaceholderText('搜索Prompt...');
      const searchInput = searchInputs[0];
      fireEvent.change(searchInput, { target: { value: '测试搜索' } });
      
      const form = searchInput.closest('form');
      if (form) {
        fireEvent.submit(form);
        expect(mockOnSearchSubmit).toHaveBeenCalledWith('测试搜索');
      }
    });

    test('应该切换移动端菜单', () => {
      render(<Navigation />);
      
      const menuButton = screen.getByRole('button', { name: /打开主菜单/i });
      expect(menuButton).toBeInTheDocument();

      // 点击菜单按钮
      fireEvent.click(menuButton);
      
      // 验证移动端菜单是否显示
      const mobileMenuItems = screen.getAllByText('首页');
      expect(mobileMenuItems.length).toBeGreaterThan(1); // 桌面端 + 移动端
    });

    test('应该应用自定义className', () => {
      const customClass = 'custom-nav-class';
      const { container } = render(<Navigation className={customClass} />);
      
      expect(container.firstChild).toHaveClass(customClass);
    });
  });

  describe('Footer', () => {
    test('应该显示默认页脚内容', () => {
      render(<Footer />);
      
      expect(screen.getByText('AI设计Prompt集合')).toBeInTheDocument();
      expect(screen.getByText(/保留所有权利/)).toBeInTheDocument();
    });

    test('应该显示页脚链接区域', () => {
      render(<Footer />);
      
      const sections = ['产品功能', '用户角色', '帮助支持', '关于我们'];
      sections.forEach(section => {
        expect(screen.getByText(section)).toBeInTheDocument();
      });
    });

    test('应该显示具体的链接项目', () => {
      render(<Footer />);
      
      const links = ['原型设计', '产品经理', '使用指南', '项目介绍'];
      links.forEach(link => {
        expect(screen.getByText(link)).toBeInTheDocument();
      });
    });

    test('应该支持简化模式', () => {
      render(<Footer variant="minimal" />);
      
      expect(screen.getByText('AI设计Prompt集合')).toBeInTheDocument();
      expect(screen.getByText(/保留所有权利/)).toBeInTheDocument();
      
      // 简化模式不应该显示详细链接
      expect(screen.queryByText('产品功能')).not.toBeInTheDocument();
    });

    test('应该显示当前年份', () => {
      render(<Footer />);
      
      const currentYear = new Date().getFullYear();
      expect(screen.getByText(new RegExp(currentYear.toString()))).toBeInTheDocument();
    });

    test('应该应用自定义className', () => {
      const customClass = 'custom-footer-class';
      const { container } = render(<Footer className={customClass} />);
      
      expect(container.firstChild).toHaveClass(customClass);
    });
  });

  describe('Layout Integration', () => {
    test('完整布局应该正确组合所有组件', () => {
      render(
        <MainLayout title="测试页面" description="测试页面描述">
          <div data-testid="page-content">页面内容</div>
        </MainLayout>
      );

      // 验证所有主要组件都存在
      expect(screen.getByRole('navigation')).toBeInTheDocument(); // Navigation
      expect(screen.getByText('测试页面')).toBeInTheDocument(); // Title
      expect(screen.getByText('测试页面描述')).toBeInTheDocument(); // Description
      expect(screen.getByTestId('page-content')).toBeInTheDocument(); // Content
      expect(screen.getByText(/保留所有权利/)).toBeInTheDocument(); // Footer
    });

    test('布局应该保持正确的DOM结构', () => {
      const { container } = render(
        <MainLayout>
          <div>内容</div>
        </MainLayout>
      );

      const layout = container.firstChild as Element;
      expect(layout).toHaveClass('min-h-screen', 'flex', 'flex-col');
    });
  });
});