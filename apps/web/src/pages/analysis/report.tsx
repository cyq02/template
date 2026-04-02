import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Report() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>报表中心</CardTitle>
        <CardDescription>查看和生成报表</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">报表内容...</p>
      </CardContent>
    </Card>
  );
}
