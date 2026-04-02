import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DbConnection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据库连接</CardTitle>
        <CardDescription>配置数据库连接</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据库连接内容...</p>
      </CardContent>
    </Card>
  );
}
