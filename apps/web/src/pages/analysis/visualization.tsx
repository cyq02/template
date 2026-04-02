import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Visualization() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>可视化看板</CardTitle>
        <CardDescription>数据可视化展示</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">可视化看板内容...</p>
      </CardContent>
    </Card>
  );
}
