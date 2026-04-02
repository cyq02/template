import { lazy } from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { LazyWrapper } from '@/components/LazyWrapper';
import type { MenuRoute, RouteConfig, SubMenuItem } from './config';

// ═══════════════════════════════════════════════════════════
// 懒加载页面组件
// ═══════════════════════════════════════════════════════════

const Analysis = lazy(() => import('@/pages/analysis/index'));
const Report = lazy(() => import('@/pages/analysis/report'));
const Visualization = lazy(() => import('@/pages/analysis/visualization'));

// ═══════════════════════════════════════════════════════════
// 路由配置
// ═══════════════════════════════════════════════════════════

export const routes: RouteConfig[] = [
  {
    path: '/analysis',
    element: <LazyWrapper><Analysis /></LazyWrapper>,
    title: '数据分析',
    mainKey: '3',
    subKey: '3-1',
  },
  {
    path: '/report',
    element: <LazyWrapper><Report /></LazyWrapper>,
    title: '报表中心',
    mainKey: '3',
    subKey: '3-2',
  },
  {
    path: '/visualization',
    element: <LazyWrapper><Visualization /></LazyWrapper>,
    title: '可视化看板',
    mainKey: '3',
    subKey: '3-3',
  },
];

// ═══════════════════════════════════════════════════════════
// 菜单配置
// ═══════════════════════════════════════════════════════════

const children: SubMenuItem[] = [
  { key: '3-1', path: '/analysis', label: '数据分析' },
  { key: '3-2', path: '/report', label: '报表中心' },
  { key: '3-3', path: '/visualization', label: '可视化看板' },
];

export const menu: MenuRoute = {
  key: '3',
  path: '/analysis',
  label: '分析工具',
  icon: <FileSpreadsheet size={20} />,
  children,
};
