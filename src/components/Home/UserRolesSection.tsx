import React from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { UserRolesSectionProps, RoleCardData } from '../../types/components';
import { UserRole } from '../../types';

/**
 * 用户角色区域组件
 * 展示针对不同用户角色的专业解决方案
 */
const UserRolesSection: React.FC<UserRolesSectionProps> = ({
  roles,
  onRoleClick,
  className = ''
}) => {
  // 默认角色数据
  const defaultRoles: RoleCardData[] = [
    {
      id: 'product-manager',
      name: '产品经理',
      title: '赋能产品经理',
      description: '专为产品经理打造的AI设计工具集，从需求分析到原型设计，全方位提升产品开发效率和质量。',
      benefits: [
        '快速生成产品原型和线框图',
        '优化用户体验和产品流程',
        '高效制定产品策略和规划',
        '提升团队协作和沟通效率'
      ],
      icon: '👨‍💼',
      color: '#3B82F6',
      promptCount: 45
    },
    {
      id: 'ui-designer',
      name: 'UI设计师',
      title: '赋能UI设计师',
      description: '专业的UI/UX设计助手，从界面设计到交互体验，助力设计师创造出色的数字产品。',
      benefits: [
        '建立完整的设计系统和规范',
        '生成创意设计方案和灵感',
        '优化用户界面和交互体验',
        '提升设计专业度和执行效率'
      ],
      icon: '🎨',
      color: '#8B5CF6',
      promptCount: 42
    }
  ];

  const rolesToRender = roles || defaultRoles;

  const handleRoleClick = (roleId: UserRole) => {
    if (onRoleClick) {
      onRoleClick(roleId);
    }
  };

  return (
    <div className={`py-16 sm:py-20 bg-gray-50 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 区域标题 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            为不同角色量身定制
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            无论您是产品经理还是UI设计师，我们都为您准备了专业的AI设计解决方案
          </p>
        </div>

        {/* 角色卡片网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {rolesToRender.map((role) => (
            <div
              key={role.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-gray-100"
            >
              {/* 卡片头部 */}
              <div 
                className="p-8 pb-6"
                style={{ 
                  background: `linear-gradient(135deg, ${role.color}10 0%, ${role.color}05 100%)`
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div 
                      className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl shadow-lg"
                      style={{ backgroundColor: role.color }}
                    >
                      {role.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">
                        {role.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span 
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: role.color }}
                        >
                          {role.promptCount} 个专业 Prompt
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 描述 */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {role.description}
                </p>
              </div>

              {/* 核心优势列表 */}
              <div className="px-8 pb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  核心优势：
                </h4>
                <ul className="space-y-3">
                  {role.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div 
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                        style={{ backgroundColor: `${role.color}20` }}
                      >
                        <svg 
                          className="w-3 h-3" 
                          style={{ color: role.color }}
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path 
                            fillRule="evenodd" 
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                            clipRule="evenodd" 
                          />
                        </svg>
                      </div>
                      <span className="text-gray-700 text-sm leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* 行动按钮 */}
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/${role.id}`}
                    className="group/btn flex-1 inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
                    style={{ 
                      background: `linear-gradient(135deg, ${role.color} 0%, ${role.color}dd 100%)`
                    }}
                    onClick={() => handleRoleClick(role.id)}
                  >
                    立即探索
                    <ArrowRightIcon className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                  
                  <Link
                    href={`/prompts?role=${role.id}`}
                    className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded-lg transition-all duration-200"
                  >
                    查看 Prompt
                  </Link>
                </div>
              </div>

              {/* 悬浮效果装饰 */}
              <div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 -translate-y-16 translate-x-16"
                style={{ backgroundColor: role.color }}
              />
            </div>
          ))}
        </div>

        {/* 通用入口 */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">
                🚀 还不确定适合的角色？
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                不用担心！我们的 Prompt 库涵盖了设计工作的各个方面，
                您可以先浏览所有内容，找到最适合您当前需求的 Prompt。
              </p>
              <Link
                href="/prompts"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-900 bg-white hover:bg-gray-100 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                浏览所有 Prompt
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRolesSection;