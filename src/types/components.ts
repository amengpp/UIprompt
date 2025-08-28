import { ReactNode } from 'react';
import { Prompt, PromptCategory, UserRole, PromptLevel, SearchFilters } from './index';

// 基础组件 Props
export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

// 布局组件 Props
export interface MainLayoutProps extends BaseComponentProps {
  title?: string;
  description?: string;
  showNavigation?: boolean;
  showFooter?: boolean;
}

export interface NavigationProps extends BaseComponentProps {
  activePath?: string;
  onSearchSubmit?: (query: string) => void;
}

export interface FooterProps extends BaseComponentProps {
  variant?: 'default' | 'minimal';
}

// 首页组件 Props
export interface HeroSectionProps extends BaseComponentProps {
  title: string;
  subtitle: string;
  ctaText: string;
  onCtaClick: () => void;
  backgroundImage?: string;
}

export interface FeatureSectionProps extends BaseComponentProps {
  features?: FeatureItem[];
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  link?: string;
}

export interface UserRolesSectionProps extends BaseComponentProps {
  roles: RoleCardData[];
  onRoleClick: (roleId: UserRole) => void;
}

export interface RoleCardData {
  id: UserRole;
  name: string;
  title: string;
  description: string;
  benefits: string[];
  icon: string;
  color: string;
  promptCount: number;
}

export interface PopularPromptsSectionProps extends BaseComponentProps {
  prompts: Prompt[];
  onPromptClick: (promptId: string) => void;
  onViewAll: () => void;
}

// Prompt 组件 Props
export interface PromptCardProps extends BaseComponentProps {
  prompt: Prompt;
  variant?: 'default' | 'compact' | 'detailed';
  showActions?: boolean;
  onPromptClick?: (promptId: string) => void;
  onLike?: (promptId: string) => void;
  onShare?: (promptId: string) => void;
}

export interface PromptListProps extends BaseComponentProps {
  prompts: Prompt[];
  loading?: boolean;
  error?: string;
  onPromptClick?: (promptId: string) => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export interface PromptDetailProps extends BaseComponentProps {
  prompt: Prompt;
  relatedPrompts?: Prompt[];
  onLike?: (promptId: string) => void;
  onShare?: (promptId: string) => void;
  onCopyContent?: (content: string) => void;
}

// 搜索和筛选组件 Props
export interface SearchBarProps extends BaseComponentProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch: (query: string) => void;
  onSubmit?: (query: string) => void;
  loading?: boolean;
}

export interface FilterPanelProps extends BaseComponentProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onReset: () => void;
  categories: PromptCategory[];
  roles: UserRole[];
  levels: PromptLevel[];
}

export interface CategoryFilterProps extends BaseComponentProps {
  categories: PromptCategory[];
  selectedCategory?: PromptCategory;
  onCategoryChange: (category: PromptCategory | undefined) => void;
}

// 交互组件 Props
export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface BadgeProps extends BaseComponentProps {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export interface TagProps extends BaseComponentProps {
  label: string;
  variant?: 'default' | 'category' | 'role' | 'level';
  removable?: boolean;
  onRemove?: () => void;
}

// 模态框和弹窗 Props
export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

export interface TooltipProps extends BaseComponentProps {
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click';
}

// 事件处理器类型
export type PromptEventHandler = (promptId: string) => void;
export type SearchEventHandler = (query: string) => void;
export type FilterEventHandler = (filters: SearchFilters) => void;
export type NavigationEventHandler = (path: string) => void;

// 表单相关类型
export interface FormFieldProps extends BaseComponentProps {
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export interface InputProps extends FormFieldProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export interface TextareaProps extends FormFieldProps {
  placeholder?: string;
  value?: string;
  rows?: number;
  onChange?: (value: string) => void;
}

export interface SelectProps extends FormFieldProps {
  options: SelectOption[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

// 数据加载状态
export interface LoadingState {
  loading: boolean;
  error?: string;
  data?: any;
}