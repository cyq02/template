import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  Bell,
  Menu,
  X,
  ChevronRight,
  HardDrive,
  Sun,
  Moon,
  Check,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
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

// ═══════════════════════════════════════════════════════════
// 通知类型定义
// ═══════════════════════════════════════════════════════════

type NotificationType = 'system' | 'message' | 'notice';

interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  content: string;
  time: string;
  read: boolean;
}

// 通知类型配置
const notificationTypeConfig = {
  system: { color: 'bg-blue-500', icon: <AlertCircle size={16} /> },
  message: { color: 'bg-green-500', icon: <MessageSquare size={16} /> },
  notice: { color: 'bg-orange-500', icon: <Bell size={16} /> },
};

// 通知项组件
function NotificationListItem({
  item,
  onRead,
}: {
  item: NotificationItem;
  onRead?: (id: string) => void;
}) {
  const config = notificationTypeConfig[item.type];

  return (
    <div className={`notification-item ${item.read ? 'read' : 'unread'}`}>
      <div className="notification-item-content">
        <div className={`notification-avatar ${config.color}`}>
          {config.icon}
        </div>
        <div className="notification-body">
          <div className="notification-title">
            <span>{item.title}</span>
            {!item.read && <span className="unread-dot" />}
          </div>
          <div className="notification-text">{item.content}</div>
          <div className="notification-time">{item.time}</div>
        </div>
      </div>
      {!item.read && (
        <Button
          variant="ghost"
          size="sm"
          className="notification-read-btn"
          onClick={() => onRead?.(item.id)}
        >
          <Check size={14} />
        </Button>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// 主布局组件
// ═══════════════════════════════════════════════════════════

function MainLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedMainKey, setSelectedMainKey] = useState('1');
  const [selectedSubKey, setSelectedSubKey] = useState('');

  // 主题状态
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  // 切换主题
  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => {
      const newTheme = !prev;
      localStorage.setItem('theme', newTheme ? 'dark' : 'light');
      if (newTheme) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newTheme;
    });
  }, []);

  // 初始化主题
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // 通知状态
  const [activeTab, setActiveTab] = useState<NotificationType | 'all'>('all');
  const [notificationLoading] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // 模拟通知数据
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      type: 'system',
      title: '系统升级通知',
      content: '系统将于今晚 22:00 进行升级维护，届时服务将暂停约 30 分钟。',
      time: '5分钟前',
      read: false,
    },
    {
      id: '2',
      type: 'message',
      title: '新消息',
      content: '张三向您发送了一条新消息，请及时查看。',
      time: '10分钟前',
      read: false,
    },
    {
      id: '3',
      type: 'notice',
      title: '任务完成提醒',
      content: '您提交的数据分析任务已完成，点击查看结果。',
      time: '1小时前',
      read: true,
    },
    {
      id: '4',
      type: 'system',
      title: '安全提醒',
      content: '检测到您的账号在新设备登录，如非本人操作请及时修改密码。',
      time: '2小时前',
      read: true,
    },
    {
      id: '5',
      type: 'message',
      title: '审批通知',
      content: '您提交的审批申请已通过，请查看详情。',
      time: '昨天',
      read: true,
    },
  ]);

  // 根据当前路径更新选中状态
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

  // 通知相关处理
  const unreadCount = notifications.filter((n) => !n.read).length;

  const unreadByType = {
    all: unreadCount,
    system: notifications.filter((n) => n.type === 'system' && !n.read).length,
    message: notifications.filter((n) => n.type === 'message' && !n.read).length,
    notice: notifications.filter((n) => n.type === 'notice' && !n.read).length,
  };

  const filteredNotifications =
    activeTab === 'all'
      ? notifications
      : notifications.filter((n) => n.type === activeTab);

  const handleReadNotification = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const handleReadAllNotifications = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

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
          {/* 主题切换按钮 */}
          <Button
            variant="ghost"
            size="icon"
            className={`header-icon-btn ${isDarkMode ? 'dark-active' : ''}`}
            onClick={toggleTheme}
            title={isDarkMode ? '切换到亮色模式' : '切换到暗黑模式'}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </Button>

          {/* 通知按钮 */}
          <div className="notification-wrapper">
            <Button
              variant="ghost"
              size="icon"
              className="header-icon-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <div className="notification-icon-wrapper">
                <Bell size={18} />
                {unreadCount > 0 && <span className="notification-badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}
              </div>
            </Button>

            {/* 通知下拉面板 */}
            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <span className="header-title">消息通知</span>
                  {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={handleReadAllNotifications}>
                      全部已读
                    </Button>
                  )}
                </div>

                {/* 过滤按钮 */}
                <div className="notification-filter">
                  {(['all', 'system', 'message', 'notice'] as const).map((type) => (
                    <Button
                      key={type}
                      variant={activeTab === type ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveTab(type)}
                      className="filter-btn"
                    >
                      {type === 'all' ? '全部' : type === 'system' ? '系统' : type === 'message' ? '消息' : '通知'}
                      {unreadByType[type] > 0 && (
                        <span className="filter-badge">{unreadByType[type]}</span>
                      )}
                    </Button>
                  ))}
                </div>

                <div className="notification-list-wrapper">
                  {notificationLoading ? (
                    <div className="notification-loading">加载中...</div>
                  ) : filteredNotifications.length > 0 ?(
                    <div className="notification-list">
                      {filteredNotifications.map((item) => (
                        <NotificationListItem
                          key={item.id}
                          item={item}
                          onRead={handleReadNotification}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="notification-empty">暂无通知</div>
                  )}
                </div>

                <div className="notification-footer">
                  <Button variant="ghost" className="w-full">
                    查看全部消息
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* 用户信息 */}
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
