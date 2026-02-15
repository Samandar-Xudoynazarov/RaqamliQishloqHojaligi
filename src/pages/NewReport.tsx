import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { storage } from '@/lib/storage';
import { Report } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft } from 'lucide-react';

export default function NewReport() {
  const { role } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });

  const user = storage.getUser();

  const handleSubmit = (status: 'draft' | 'published') => {
    if (role && formData.title && formData.content && user) {
      const newReport: Report = {
        id: Date.now().toString(),
        title: formData.title,
        content: formData.content,
        author: user.username,
        date: new Date().toLocaleDateString('uz-UZ'),
        status
      };
      storage.addReport(role, newReport);
      navigate(`/dashboard/${role}/reports`);
    }
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate(`/dashboard/${role}/reports`)}
          size="sm"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Orqaga
        </Button>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 md:mb-2">Yangi Hisobot</h2>
          <p className="text-sm md:text-base text-gray-600">Yangi hisobot yozing</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hisobot Ma'lumotlari</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <Label htmlFor="title">Hisobot Sarlavhasi</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Hisobot sarlavhasini kiriting"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="content">Hisobot Matni</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Hisobot matnini kiriting..."
                className="mt-2 min-h-[400px]"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                onClick={() => handleSubmit('draft')}
                variant="outline"
                className="flex-1"
                disabled={!formData.title || !formData.content}
                size="sm"
              >
                Qoralama sifatida saqlash
              </Button>
              <Button
                onClick={() => handleSubmit('published')}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                disabled={!formData.title || !formData.content}
                size="sm"
              >
                Nashr etish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}