import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataExport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据导出</CardTitle>
        <CardDescription>导出数据</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据导出内容...</p>
      </CardContent>
    </Card>
  );
}
