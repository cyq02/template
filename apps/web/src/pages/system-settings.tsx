import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SystemSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>系统设置</CardTitle>
        <CardDescription>配置系统参数</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">系统设置内容...</p>
      </CardContent>
    </Card>
  );
}
