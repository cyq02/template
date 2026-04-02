import { lazy } from 'react';
import { HardDrive } from 'lucide-react';
import { LazyWrapper } from '@/components/LazyWrapper';
import type { MenuRoute, RouteConfig, MenuGroup } from './config';

// ═══════════════════════════════════════════════════════════
// 懒加载页面组件
// ═══════════════════════════════════════════════════════════

const DbConnection = lazy(() => import('@/pages/datasource/db'));
const ApiInterface = lazy(() => import('@/pages/datasource/api'));
const FileImport = lazy(() => import('@/pages/datasource/import'));
const DataExport = lazy(() => import('@/pages/datasource/export'));

// ═══════════════════════════════════════════════════════════
// 路由配置
// ═══════════════════════════════════════════════════════════

export const routes: RouteConfig[] = [
  {
    path: '/datasource/db',
    element: <LazyWrapper><DbConnection /></LazyWrapper>,
    title: '数据库连接',
    mainKey: '4',
    subKey: '4-1',
  },
  {
    path: '/datasource/api',
    element: <LazyWrapper><ApiInterface /></LazyWrapper>,
    title: 'API接口',
    mainKey: '4',
    subKey: '4-2',
  },
  {
    path: '/datasource/import',
    element: <LazyWrapper><FileImport /></LazyWrapper>,
    title: '文件导入',
    mainKey: '4',
    subKey: '4-3',
  },
  {
    path: '/datasource/export',
    element: <LazyWrapper><DataExport /></LazyWrapper>,
    title: '数据导出',
    mainKey: '4',
    subKey: '4-4',
  },
];

// ═══════════════════════════════════════════════════════════
// 菜单配置
// ═══════════════════════════════════════════════════════════

const children: MenuGroup[] = [
  {
    groupTitle: '连接配置',
    items: [
      { key: '4-1', path: '/datasource/db', label: '数据库连接' },
      { key: '4-2', path: '/datasource/api', label: 'API接口' },
    ],
  },
  {
    groupTitle: '导入导出',
    items: [
      { key: '4-3', path: '/datasource/import', label: '文件导入' },
      { key: '4-4', path: '/datasource/export', label: '数据导出' },
    ],
  },
];

export const menu: MenuRoute = {
  key: '4',
  path: '/datasource',
  label: '数据源',
  icon: <HardDrive size={20} />,
  children,
};
