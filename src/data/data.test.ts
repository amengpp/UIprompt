/**
 * @jest-environment jsdom
 */

import { 
  testPrompts, 
  testCategories, 
  testRoles, 
  testUtils, 
  testConstants 
} from '../data/testData';
import { mockPrompts, mockCategories, mockRoles } from '../data/mockData';

describe('数据层基础测试', () => {
  describe('测试数据完整性', () => {
    test('测试数据应该包含必要的Prompt', () => {
      expect(testPrompts).toBeDefined();
      expect(Array.isArray(testPrompts)).toBe(true);
      expect(testPrompts.length).toBeGreaterThan(0);
    });

    test('测试数据应该包含必要的分类', () => {
      expect(testCategories).toBeDefined();
      expect(Array.isArray(testCategories)).toBe(true);
      expect(testCategories.length).toBeGreaterThan(0);
    });

    test('测试数据应该包含必要的角色', () => {
      expect(testRoles).toBeDefined();
      expect(Array.isArray(testRoles)).toBe(true);
      expect(testRoles.length).toBeGreaterThan(0);
    });
  });

  describe('Mock数据完整性', () => {
    test('Mock数据应该包含丰富的Prompt', () => {
      expect(mockPrompts).toBeDefined();
      expect(Array.isArray(mockPrompts)).toBe(true);
      expect(mockPrompts.length).toBeGreaterThan(2);
    });

    test('Mock数据应该包含完整的分类信息', () => {
      expect(mockCategories).toBeDefined();
      expect(Array.isArray(mockCategories)).toBe(true);
      expect(mockCategories.length).toBeGreaterThan(2);
    });

    test('Mock数据应该包含角色信息', () => {
      expect(mockRoles).toBeDefined();
      expect(Array.isArray(mockRoles)).toBe(true);
      expect(mockRoles.length).toBeGreaterThan(1);
    });
  });

  describe('测试工具函数', () => {
    test('createMockPrompt应该创建有效的Prompt对象', () => {
      const mockPrompt = testUtils.createMockPrompt();
      expect(mockPrompt).toBeDefined();
      expect(mockPrompt.id).toBeDefined();
      expect(mockPrompt.title).toBeDefined();
      expect(mockPrompt.content).toBeDefined();
    });

    test('createMockPrompt应该支持属性覆盖', () => {
      const customTitle = '自定义标题';
      const mockPrompt = testUtils.createMockPrompt({ title: customTitle });
      expect(mockPrompt.title).toBe(customTitle);
    });

    test('createMockCategory应该创建有效的Category对象', () => {
      const mockCategory = testUtils.createMockCategory();
      expect(mockCategory).toBeDefined();
      expect(mockCategory.id).toBeDefined();
      expect(mockCategory.name).toBeDefined();
    });

    test('createMockRole应该创建有效的Role对象', () => {
      const mockRole = testUtils.createMockRole();
      expect(mockRole).toBeDefined();
      expect(mockRole.id).toBeDefined();
      expect(mockRole.name).toBeDefined();
    });
  });

  describe('测试常量', () => {
    test('测试常量应该包含有效的ID', () => {
      expect(testConstants.PROMPT_IDS.VALID).toBeDefined();
      expect(testConstants.PROMPT_IDS.INVALID).toBeDefined();
    });

    test('测试常量应该包含有效的分类', () => {
      expect(testConstants.CATEGORIES.PROTOTYPE).toBeDefined();
      expect(testConstants.CATEGORIES.UI_DESIGN).toBeDefined();
    });

    test('测试常量应该包含有效的角色', () => {
      expect(testConstants.ROLES.PM).toBeDefined();
      expect(testConstants.ROLES.DESIGNER).toBeDefined();
    });
  });

  describe('数据结构验证', () => {
    test('Prompt对象应该具有必需的属性', () => {
      const prompt = testPrompts[0];
      expect(prompt.id).toBeDefined();
      expect(prompt.title).toBeDefined();
      expect(prompt.description).toBeDefined();
      expect(prompt.content).toBeDefined();
      expect(prompt.category).toBeDefined();
      expect(prompt.targetRole).toBeDefined();
      expect(prompt.level).toBeDefined();
      expect(Array.isArray(prompt.targetRole)).toBe(true);
      expect(Array.isArray(prompt.useCase)).toBe(true);
      expect(Array.isArray(prompt.tags)).toBe(true);
    });

    test('Category对象应该具有必需的属性', () => {
      const category = testCategories[0];
      expect(category.id).toBeDefined();
      expect(category.name).toBeDefined();
      expect(category.description).toBeDefined();
      expect(category.icon).toBeDefined();
      expect(category.color).toBeDefined();
      expect(Array.isArray(category.targetRoles)).toBe(true);
      expect(typeof category.promptCount).toBe('number');
    });

    test('Role对象应该具有必需的属性', () => {
      const role = testRoles[0];
      expect(role.id).toBeDefined();
      expect(role.name).toBeDefined();
      expect(role.title).toBeDefined();
      expect(role.description).toBeDefined();
      expect(Array.isArray(role.benefits)).toBe(true);
      expect(Array.isArray(role.primaryCategories)).toBe(true);
      expect(Array.isArray(role.featuredPrompts)).toBe(true);
    });
  });
});