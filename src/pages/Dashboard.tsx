import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { storage } from '@/lib/storage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Users, FileText, Database, Activity } from 'lucide-react';

export default function Dashboard() {
  const { role } = useParams();
  const [stats, setStats] = useState({
    totalData: 0,
    totalReports: 0,
    activeUsers: 0,
    completedTasks: 0
  });

  useEffect(() => {
    if (role) {
      const data = storage.getData(role);
      const reports = storage.getReports(role);
      setStats({
        totalData: data.length,
        totalReports: reports.length,
        activeUsers: Math.floor(Math.random() * 50) + 10,
        completedTasks: Math.floor(Math.random() * 100) + 50
      });
    }
  }, [role]);

  const statCards = [
    {
      title: 'Jami Ma\'lumotlar',
      value: stats.totalData,
      icon: Database,
      change: '+12%',
      positive: true
    },
    {
      title: 'Hisobotlar',
      value: stats.totalReports,
      icon: FileText,
      change: '+8%',
      positive: true
    },
    {
      title: 'Faol Foydalanuvchilar',
      value: stats.activeUsers,
      icon: Users,
      change: '+5%',
      positive: true
    },
    {
      title: 'Bajarilgan Vazifalar',
      value: stats.completedTasks,
      icon: Activity,
      change: '-3%',
      positive: false
    }
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 md:mb-2">Dashboard</h2>
        <p className="text-sm md:text-base text-gray-600">Umumiy ma'lumotlar va statistika</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs mt-1">
                  {stat.positive ? (
                    <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                  )}
                  <span className={stat.positive ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                  <span className="text-gray-600 ml-1">o'tgan oyga nisbatan</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Card>
          <CardHeader>
            <CardTitle>So'nggi Faoliyat</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex items-center justify-between border-b pb-3">
                  <div>
                    <p className="font-medium">Yangi ma'lumot qo'shildi</p>
                    <p className="text-sm text-gray-600">{item} soat oldin</p>
                  </div>
                  <Activity className="h-4 w-4 text-blue-600" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tezkor Havolalar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                <p className="font-medium text-blue-900">Yangi ma'lumot qo'shish</p>
                <p className="text-sm text-blue-700">Tizimga yangi ma'lumot kiriting</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                <p className="font-medium text-green-900">Hisobot yaratish</p>
                <p className="text-sm text-green-700">Yangi hisobot tayyorlang</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors">
                <p className="font-medium text-purple-900">Ma'lumotlarni ko'rish</p>
                <p className="text-sm text-purple-700">Barcha ma'lumotlarni ko'ring</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}