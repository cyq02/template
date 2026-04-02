import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataTheme() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据主题</CardTitle>
        <CardDescription>管理数据主题分类</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据主题内容...</p>
      </CardContent>
    </Card>
  );
}
