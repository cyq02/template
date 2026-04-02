import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Bell, Menu, X, ChevronRight, HardDrive } from 'lucide-react';
import {
  menuRoutes,
  routes,
  notFoundRoute,
  hasChildren,
  isGroupMode,
  getAllSubItems,
  findMainMenuByPath,
  findSubItemByPath,
} from './routes/config';
import type { MenuGroup, SubMenuItem } from './routes/config';
import './App.css';

function MainLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMainKey, setSelectedMainKey] = useState('1');
  const [selectedSubKey, setSelectedSubKey] = useState('');

  useEffect(() => {
    const currentPath = location.pathname;
    const mainMenu = findMainMenuByPath(currentPath);
    const subItem = findSubItemByPath(currentPath);

    if (mainMenu) {
      setSelectedMainKey(mainMenu.key);
      setSelectedSubKey(subItem ? subItem.key : '');
    }
  }, [location.pathname]);

  const currentMenu = menuRoutes.find((item) => item.key === selectedMainKey);
  const showSubMenu = currentMenu?.children && hasChildren(currentMenu.children) && !collapsed;
  const grouped = currentMenu?.children ? isGroupMode(currentMenu.children) : false;

  const handleMainMenuClick = (key: string) => {
    const menu = menuRoutes.find((item) => item.key === key);
    if (!menu) return;

    if (menu.children && hasChildren(menu.children)) {
      const allItems = getAllSubItems(menu.children);
      navigate(allItems[0]?.path || menu.path);
    } else {
      navigate(menu.path);
    }
  };

  const handleSubMenuClick = (path: string, key: string) => {
    setSelectedSubKey(key);
    navigate(path);
  };

  const currentSubItem = findSubItemByPath(location.pathname);

  return (
    <div className="layout">
      {/* Header */}
      <header className="layout-header">
        <div className="header-left">
          <div className="logo">
            <HardDrive size={26} className="text-blue-400" />
            <span className="logo-text">临床数据分析空间</span>
          </div>
        </div>
        <div className="header-right">
          <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-700">
            <Bell size={20} />
          </Button>
          <div className="user-info">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium">
              A
            </div>
            <span className="user-name">管理员</span>
          </div>
        </div>
      </header>

      <div className="layout-body">
        {/* Main Sidebar */}
        <aside className={`layout-sider-main ${collapsed ? 'collapsed' : ''}`}>
          <div className="sider-menu-wrapper">
            {menuRoutes.map((item) => (
              <div
                key={item.key}
                className={`sider-menu-item ${selectedMainKey === item.key ? 'active' : ''}`}
                onClick={() => handleMainMenuClick(item.key)}
                title={collapsed ? item.label : undefined}
              >
                <div className="menu-icon">{item.icon}</div>
                {!collapsed && <span className="menu-label">{item.label}</span>}
              </div>
            ))}
          </div>
          <div className="sider-trigger" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <Menu size={18} /> : <X size={18} />}
          </div>
        </aside>

        {/* Sub Sidebar */}
        {showSubMenu && (
          <div className="layout-sider-sub">
            <div className="sub-menu-header">
              <span className="sub-menu-title">{currentMenu?.label}</span>
            </div>
            <div className="sub-menu-list">
              {grouped
                ? (currentMenu!.children as MenuGroup[]).map((group) => (
                    <div key={group.groupTitle} className="sub-menu-group">
                      <div className="sub-menu-group-title">{group.groupTitle}</div>
                      {group.items.map((item) => (
                        <div
                          key={item.key}
                          className={`sub-menu-item ${selectedSubKey === item.key ? 'active' : ''}`}
                          onClick={() => handleSubMenuClick(item.path, item.key)}
                        >
                          {item.label}
                        </div>
                      ))}
                    </div>
                  ))
                : (currentMenu!.children as SubMenuItem[]).map((item) => (
                    <div
                      key={item.key}
                      className={`sub-menu-item ${selectedSubKey === item.key ? 'active' : ''}`}
                      onClick={() => handleSubMenuClick(item.path, item.key)}
                    >
                      {item.label}
                    </div>
                  ))}
            </div>
          </div>
        )}

        {/* Main Content */}
        <main
          className="layout-content"
          style={{
            marginLeft: showSubMenu ? '400px' : collapsed ? '64px' : '200px',
          }}
        >
          <div className="content-wrapper">
            {/* Breadcrumb */}
            <div className="page-header">
              <div className="breadcrumb-nav">
                {currentMenu && (
                  <span
                    className={`breadcrumb-item ${!currentSubItem ? 'current' : ''}`}
                    onClick={() => {
                      if (currentMenu.children) {
                        const firstItem = getAllSubItems(currentMenu.children)[0];
                        if (firstItem) navigate(firstItem.path);
                      } else {
                        navigate(currentMenu.path);
                      }
                    }}
                  >
                    <span className="breadcrumb-icon">{currentMenu.icon}</span>
                    {currentMenu.label}
                  </span>
                )}
                {currentSubItem && (
                  <>
                    <ChevronRight size={14} className="breadcrumb-separator" />
                    <span className="breadcrumb-item current">{currentSubItem.label}</span>
                  </>
                )}
              </div>
            </div>

            <div className="content-area">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          <Route path="/" element={routes.find((r) => r.path === '/dashboard')?.element} />
          <Route path="*" element={notFoundRoute.element} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
