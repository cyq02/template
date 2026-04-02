import { lazy } from 'react';
import { Database } from 'lucide-react';
import { LazyWrapper } from '@/components/LazyWrapper';
import type { MenuRoute, RouteConfig, MenuGroup } from './config';

// ═══════════════════════════════════════════════════════════
// 懒加载页面组件
// ═══════════════════════════════════════════════════════════

const DataAsset = lazy(() => import('@/pages/data/asset'));
const DataSource = lazy(() => import('@/pages/data/source'));
const DataTheme = lazy(() => import('@/pages/data/theme'));
const DataQuality = lazy(() => import('@/pages/data/quality'));

// ═══════════════════════════════════════════════════════════
// 路由配置
// ═══════════════════════════════════════════════════════════

export const routes: RouteConfig[] = [
  {
    path: '/data/asset',
    element: <LazyWrapper><DataAsset /></LazyWrapper>,
    title: '数据资产',
    mainKey: '2',
    subKey: '2-1',
  },
  {
    path: '/data/source',
    element: <LazyWrapper><DataSource /></LazyWrapper>,
    title: '数据来源',
    mainKey: '2',
    subKey: '2-2',
  },
  {
    path: '/data/theme',
    element: <LazyWrapper><DataTheme /></LazyWrapper>,
    title: '数据主题',
    mainKey: '2',
    subKey: '2-3',
  },
  {
    path: '/data/quality',
    element: <LazyWrapper><DataQuality /></LazyWrapper>,
    title: '数据质量',
    mainKey: '2',
    subKey: '2-4',
  },
];

// ═══════════════════════════════════════════════════════════
// 菜单配置
// ═══════════════════════════════════════════════════════════

const children: MenuGroup[] = [
  {
    groupTitle: '数据',
    items: [
      { key: '2-1', path: '/data/asset', label: '数据资产' },
      { key: '2-2', path: '/data/source', label: '数据来源' },
    ],
  },
  {
    groupTitle: '设置',
    items: [
      { key: '2-3', path: '/data/theme', label: '数据主题' },
      { key: '2-4', path: '/data/quality', label: '数据质量' },
    ],
  },
];

export const menu: MenuRoute = {
  key: '2',
  path: '/data',
  label: '数据管理',
  icon: <Database size={20} />,
  children,
};
