import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Analysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据分析</CardTitle>
        <CardDescription>进行数据分析</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据分析内容...</p>
      </CardContent>
    </Card>
  );
}
