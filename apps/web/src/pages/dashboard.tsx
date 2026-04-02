import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">首页概览</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: '总用户数', value: '2,450', change: '+10%' },
          { title: '数据资产', value: '1,234', change: '+15%' },
          { title: '分析任务', value: '567', change: '+20%' },
          { title: '系统健康', value: '98.5%', change: '+5%' },
        ].map((item) => (
          <Card key={item.title}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p className="text-xs text-green-600">{item.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
