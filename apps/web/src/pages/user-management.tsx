import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function UserManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>用户管理</CardTitle>
        <CardDescription>管理用户和权限</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">用户管理内容...</p>
      </CardContent>
    </Card>
  );
}
