import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '@/lib/storage';
import { ROLES } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const selectedRoleId = storage.getSelectedRole();
  const selectedRole = ROLES.find(r => r.id === selectedRoleId);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!selectedRole) {
    navigate('/');
    return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const user = storage.login(username, password, selectedRoleId!);
    
    if (user) {
      navigate(`/dashboard/${selectedRoleId}`);
    } else {
      setError('Login yoki parol noto\'g\'ri. Iltimos, qaytadan urinib ko\'ring.');
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 md:p-8 relative"
      style={{
        backgroundImage: 'url(https://mgx-backend-cdn.metadl.com/generate/images/972555/2026-02-15/1c069979-4006-47af-8617-d81485a8f1e0.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="relative z-10 w-full max-w-md">
        <Button
          variant="ghost"
          className="mb-4 text-white hover:bg-white/20"
          onClick={() => navigate('/')}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Orqaga
        </Button>

        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="text-4xl md:text-6xl mb-3 md:mb-4">{selectedRole.icon}</div>
            <CardTitle className="text-xl md:text-2xl">{selectedRole.name}</CardTitle>
            <CardDescription className="text-sm md:text-base">Tizimga kirish uchun ma'lumotlaringizni kiriting</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Foydalanuvchi nomi</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Foydalanuvchi nomini kiriting"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Parol</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Parolni kiriting"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                Kirish
              </Button>

              <div className="text-sm text-gray-600 text-center mt-4">
                <p>Test uchun:</p>
                <p className="font-mono">Login: admin{ROLES.findIndex(r => r.id === selectedRoleId) + 1}</p>
                <p className="font-mono">Parol: admin123</p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}