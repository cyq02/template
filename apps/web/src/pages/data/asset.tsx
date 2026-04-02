import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DataAsset() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>数据资产</CardTitle>
        <CardDescription>管理您的数据资产</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">数据资产内容...</p>
      </CardContent>
    </Card>
  );
}
