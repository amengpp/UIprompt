import React from 'react';
import Link from 'next/link';
import { FooterProps } from '../../types/components';

/**
 * 页脚组件
 * 提供网站的底部信息，包括链接、版权等
 */
const Footer: React.FC<FooterProps> = ({
  variant = 'default',
  className = ''
}) => {
  const currentYear = new Date().getFullYear();

  // 页脚链接数据
  const footerSections = [
    {
      title: '产品功能',
      links: [
        { name: '原型设计', href: '/prompts?category=prototype-design' },
        { name: 'UI设计', href: '/prompts?category=ui-design' },
        { name: '用户研究', href: '/prompts?category=ux-research' },
        { name: '设计系统', href: '/prompts?category=design-system' }
      ]
    },
    {
      title: '用户角色',
      links: [
        { name: '产品经理', href: '/product-manager' },
        { name: 'UI设计师', href: '/ui-designer' },
        { name: 'Prompt库', href: '/prompts' }
      ]
    },
    {
      title: '帮助支持',
      links: [
        { name: '使用指南', href: '#' },
        { name: '常见问题', href: '#' },
        { name: '联系我们', href: '#' },
        { name: '反馈建议', href: '#' }
      ]
    },
    {
      title: '关于我们',
      links: [
        { name: '项目介绍', href: '#' },
        { name: '开源贡献', href: '#' },
        { name: '隐私政策', href: '#' },
        { name: '服务条款', href: '#' }
      ]
    }
  ];

  if (variant === 'minimal') {
    return (
      <footer className={`bg-gray-50 border-t border-gray-200 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <span className="text-2xl">🤖</span>
              <span className="text-lg font-semibold text-gray-900">AI设计Prompt集合</span>
            </div>
            <div className="text-sm text-gray-600">
              © {currentYear} AI设计Prompt集合. 保留所有权利.
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={`bg-white border-t border-gray-200 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 主要内容区域 */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 品牌信息 */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-3xl">🤖</span>
              <span className="text-xl font-bold text-gray-900">AI设计Prompt集合</span>
            </div>
            <p className="text-gray-600 mb-6 text-sm leading-6">
              专为产品经理和UI设计师打造的AI设计工具集，
              通过高质量的Prompt提升设计效率和创作质量。
            </p>
            <div className="flex space-x-4">
              {/* 社交媒体链接 */}
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="GitHub"
              >
                <span className="text-xl">📱</span>
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Twitter"
              >
                <span className="text-xl">🐦</span>
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Email"
              >
                <span className="text-xl">✉️</span>
              </a>
            </div>
          </div>

          {/* 链接区域 */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 底部版权区域 */}
        <div className="border-t border-gray-200 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-600 mb-4 md:mb-0">
              © {currentYear} AI设计Prompt集合. 保留所有权利. 
              <span className="ml-2">
                基于 <span className="font-medium">Next.js</span> 构建
              </span>
            </div>
            <div className="flex space-x-6">
              <Link 
                href="#" 
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                隐私政策
              </Link>
              <Link 
                href="#" 
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                服务条款
              </Link>
              <Link 
                href="#" 
                className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
              >
                Cookie政策
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;