import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataQuality() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据质量</CardTitle>
        <CardDescription>监控数据质量</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据质量内容...</p>
      </CardContent>
    </Card>
  );
}
