import React from 'react';
import { MainLayoutProps } from '../../types/components';
import Navigation from './Navigation';
import Footer from './Footer';

/**
 * 主布局组件
 * 提供网站的基本布局结构，包括导航栏、内容区域和页脚
 */
const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  title,
  description,
  showNavigation = true,
  showFooter = true,
  className = ''
}) => {
  return (
    <div className={`min-h-screen flex flex-col bg-gray-50 ${className}`}>
      {/* 导航栏 */}
      {showNavigation && (
        <Navigation />
      )}

      {/* 页面标题区域 */}
      {(title || description) && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {title && (
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {title}
              </h1>
            )}
            {description && (
              <p className="text-lg text-gray-600 max-w-3xl">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      {/* 主内容区域 */}
      <main className="flex-1">
        {children}
      </main>

      {/* 页脚 */}
      {showFooter && (
        <Footer />
      )}
    </div>
  );
};

export default MainLayout;