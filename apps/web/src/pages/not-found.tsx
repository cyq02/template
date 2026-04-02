import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="space-y-6">
        <h1 className="text-9xl font-bold text-muted-foreground/20">404</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">页面不存在</h2>
          <p className="text-muted-foreground">
            抱歉，您访问的页面不存在或已被移除
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft size={16} className="mr-2" />
            返回上页
          </Button>
          <Button asChild>
            <Link to="/dashboard">
              <Home size={16} className="mr-2" />
              返回首页
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
