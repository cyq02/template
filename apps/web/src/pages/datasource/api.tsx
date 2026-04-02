import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ApiInterface() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>API接口</CardTitle>
        <CardDescription>配置API接口</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">API接口内容...</p>
      </CardContent>
    </Card>
  );
}
