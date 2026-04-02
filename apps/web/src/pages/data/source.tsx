import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataSource() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据来源</CardTitle>
        <CardDescription>配置数据来源</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据来源内容...</p>
      </CardContent>
    </Card>
  );
}
