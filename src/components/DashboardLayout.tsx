import { useEffect, useState } from 'react';
import { useNavigate, useParams, Outlet, Link, useLocation } from 'react-router-dom';
import { storage } from '@/lib/storage';
import { ROLES, User } from '@/types';
import { Button } from '@/components/ui/button';
import { LogOut, Home, Database, FileText, PlusCircle } from 'lucide-react';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { role } = useParams();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const currentRole = ROLES.find(r => r.id === role);

  useEffect(() => {
    const userData = storage.getUser();
    if (!userData || userData.role !== role) {
      navigate('/');
      return;
    }
    setUser(userData);
  }, [role, navigate]);

  const handleLogout = () => {
    storage.logout();
    navigate('/');
  };

  if (!user || !currentRole) {
    return null;
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="text-2xl md:text-3xl">{currentRole.icon}</div>
            <div>
              <h1 className="text-base md:text-xl font-bold text-gray-900 line-clamp-1">{currentRole.name}</h1>
              <p className="text-xs md:text-sm text-gray-600">{user.username}</p>
            </div>
          </div>
          
          <Button
            variant="outline"
            onClick={handleLogout}
            className="flex items-center space-x-1 md:space-x-2 text-xs md:text-sm"
            size="sm"
          >
            <LogOut className="h-3 w-3 md:h-4 md:w-4" />
            <span className="hidden sm:inline">Chiqish</span>
          </Button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-white border-b md:border-r md:border-b-0 border-gray-200 p-3 md:p-4 md:min-h-[calc(100vh-73px)]">
          <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto md:overflow-x-visible">
            <Link to={`/dashboard/${role}`} className="flex-shrink-0">
              <Button
                variant={isActive(`/dashboard/${role}`) ? 'default' : 'ghost'}
                className="w-full md:justify-start justify-center whitespace-nowrap"
                size="sm"
              >
                <Home className="mr-0 md:mr-2 h-4 w-4" />
                <span className="hidden md:inline">Asosiy</span>
              </Button>
            </Link>

            <Link to={`/dashboard/${role}/data`} className="flex-shrink-0">
              <Button
                variant={isActive(`/dashboard/${role}/data`) ? 'default' : 'ghost'}
                className="w-full md:justify-start justify-center whitespace-nowrap"
                size="sm"
              >
                <Database className="mr-0 md:mr-2 h-4 w-4" />
                <span className="hidden md:inline">Ma'lumotlar</span>
              </Button>
            </Link>

            <Link to={`/dashboard/${role}/reports`} className="flex-shrink-0">
              <Button
                variant={isActive(`/dashboard/${role}/reports`) ? 'default' : 'ghost'}
                className="w-full md:justify-start justify-center whitespace-nowrap"
                size="sm"
              >
                <FileText className="mr-0 md:mr-2 h-4 w-4" />
                <span className="hidden md:inline">Hisobotlar</span>
              </Button>
            </Link>

            <Link to={`/dashboard/${role}/new-report`} className="flex-shrink-0">
              <Button
                variant={isActive(`/dashboard/${role}/new-report`) ? 'default' : 'ghost'}
                className="w-full md:justify-start justify-center whitespace-nowrap"
                size="sm"
              >
                <PlusCircle className="mr-0 md:mr-2 h-4 w-4" />
                <span className="hidden md:inline">Yangi Hisobot</span>
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}