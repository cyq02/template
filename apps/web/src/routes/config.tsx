import { lazy } from 'react';
import { LazyWrapper } from '@/components/LazyWrapper';
import {
  LayoutDashboard,
  UserCog,
  Settings as SettingsIcon,
} from 'lucide-react';
import { menu as dataMenu, routes as dataRoutes } from './data';
import { menu as analysisMenu, routes as analysisRoutes } from './analysis';
import { menu as datasourceMenu, routes as datasourceRoutes } from './datasource';

// ═══════════════════════════════════════════════════════════
// Types
// ═══════════════════════════════════════════════════════════

/** 子菜单项（仅菜单显示，不含 element） */
export type SubMenuItem = {
  key: string;
  path: string;
  label: string;
};

/** 菜单分组 */
export type MenuGroup = {
  groupTitle: string;
  items: SubMenuItem[];
};

/** 子菜单（列表或分组） */
export type SubMenuChildren = SubMenuItem[] | MenuGroup[];

/** 一级菜单配置 */
export type MenuRoute = {
  key: string;
  path: string;
  label: string;
  icon: React.ReactNode;
  element?: React.ReactNode;
  children?: SubMenuChildren;
};

/** 路由配置（用于 <Routes>） */
export type RouteConfig = {
  path: string;
  element: React.ReactNode;
  title: string;
  mainKey: string;
  subKey?: string;
};

// ═══════════════════════════════════════════════════════════
// Lazy loaded pages (无二级菜单的页面)
// ═══════════════════════════════════════════════════════════

const Dashboard = lazy(() => import('@/pages/dashboard'));
const UserManagement = lazy(() => import('@/pages/user-management'));
const SystemSettings = lazy(() => import('@/pages/system-settings'));
const NotFound = lazy(() => import('@/pages/not-found'));

// ═══════════════════════════════════════════════════════════
// Menu Configuration
// ═══════════════════════════════════════════════════════════

export const menuRoutes: MenuRoute[] = [
  {
    key: '1',
    path: '/dashboard',
    label: '首页概览',
    icon: <LayoutDashboard size={20} />,
    element: <LazyWrapper><Dashboard /></LazyWrapper>,
  },
  dataMenu,
  analysisMenu,
  datasourceMenu,
  {
    key: '5',
    path: '/user',
    label: '用户管理',
    icon: <UserCog size={20} />,
    element: <LazyWrapper><UserManagement /></LazyWrapper>,
  },
  {
    key: '6',
    path: '/settings',
    label: '系统设置',
    icon: <SettingsIcon size={20} />,
    element: <LazyWrapper><SystemSettings /></LazyWrapper>,
  },
];

// ═══════════════════════════════════════════════════════════
// Flatten all routes
// ═══════════════════════════════════════════════════════════

const baseRoutes: { path: string; element: React.ReactNode }[] = menuRoutes
  .filter((menu) => menu.element)
  .map((menu) => ({ path: menu.path, element: menu.element! }));

export const routes = [
  ...baseRoutes,
  ...dataRoutes,
  ...analysisRoutes,
  ...datasourceRoutes,
];

// 404 路由
export const notFoundRoute = {
  element: <LazyWrapper><NotFound /></LazyWrapper>,
};

// ═══════════════════════════════════════════════════════════
// Helper Functions
// ═══════════════════════════════════════════════════════════

export function hasChildren(children?: SubMenuChildren): boolean {
  if (!children) return false;
  return children.length > 0;
}

export function isGroupMode(children: SubMenuChildren): boolean {
  return children.length > 0 && 'groupTitle' in children[0];
}

export function getAllSubItems(children: SubMenuChildren): SubMenuItem[] {
  if (!children || children.length === 0) return [];
  if (isGroupMode(children)) {
    return (children as MenuGroup[]).flatMap((group) => group.items);
  }
  return children as SubMenuItem[];
}

export function findMainMenuByPath(path: string): MenuRoute | undefined {
  return menuRoutes.find((menu) => {
    if (menu.path === path) return true;
    if (menu.children) {
      const allItems = getAllSubItems(menu.children);
      return allItems.some((item) => item.path === path);
    }
    return false;
  });
}

export function findSubItemByPath(path: string): SubMenuItem | undefined {
  for (const menu of menuRoutes) {
    if (menu.children) {
      const allItems = getAllSubItems(menu.children);
      const found = allItems.find((item) => item.path === path);
      if (found) return found;
    }
  }
  return undefined;
}
