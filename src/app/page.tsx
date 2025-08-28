'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '../components/Layout/MainLayout';
import HeroSection from '../components/Home/HeroSection';
import FeatureSection from '../components/Home/FeatureSection';
import UserRolesSection from '../components/Home/UserRolesSection';
import PopularPromptsSection from '../components/Home/PopularPromptsSection';
import { mockPrompts, getFeaturedPrompts, mockRoles } from '../data/mockData';
import { UserRole } from '../types';

export default function Home() {
  const router = useRouter();

  // 获取推荐的Prompt数据
  const featuredPrompts = getFeaturedPrompts().slice(0, 6); // 取前6个精选Prompt

  // 处理Hero区域CTA点击
  const handleHeroCta = () => {
    router.push('/prompts');
  };

  // 处理角色点击
  const handleRoleClick = (roleId: UserRole) => {
    router.push(`/${roleId}`);
  };

  // 处理Prompt点击
  const handlePromptClick = (promptId: string) => {
    router.push(`/prompts/${promptId}`);
  };

  // 处理查看全部Prompt
  const handleViewAllPrompts = () => {
    router.push('/prompts');
  };

  return (
    <MainLayout>
      {/* Hero区域 */}
      <HeroSection
        title="AI 设计 Prompt 集合"
        subtitle="专为产品经理和UI设计师打造的专业AI设计工具集。通过高质量的Prompt提升设计效率，让AI成为您创意工作的最佳伙伴。从原型设计到用户研究，从界面设计到产品策略，我们为您提供经过验证的专业提示语。"
        ctaText="立即开始探索"
        onCtaClick={handleHeroCta}
        className=""
      />

      {/* 功能特色区域 */}
      <FeatureSection className="" />

      {/* 用户角色区域 */}
      <UserRolesSection
        roles={mockRoles.map(role => ({
          id: role.id,
          name: role.name,
          title: role.title,
          description: role.description,
          benefits: role.benefits,
          icon: role.icon,
          color: role.color,
          promptCount: role.featuredPrompts.length
        }))}
        onRoleClick={handleRoleClick}
        className=""
      />

      {/* 热门Prompt区域 */}
      <PopularPromptsSection
        prompts={featuredPrompts}
        onPromptClick={handlePromptClick}
        onViewAll={handleViewAllPrompts}
        className=""
      />
    </MainLayout>
  );
}
