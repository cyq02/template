import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function FileImport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>文件导入</CardTitle>
        <CardDescription>导入数据文件</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">文件导入内容...</p>
      </CardContent>
    </Card>
  );
}
