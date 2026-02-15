import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { storage } from '@/lib/storage';
import { DashboardData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Edit, Trash2 } from 'lucide-react';

export default function DataManagement() {
  const { role } = useParams();
  const [data, setData] = useState<DashboardData[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DashboardData | null>(null);
  const [formData, setFormData] = useState({ title: '', value: '', change: '' });

  useEffect(() => {
    if (role) {
      loadData();
    }
  }, [role]);

  const loadData = () => {
    if (role) {
      const loadedData = storage.getData(role);
      setData(loadedData);
    }
  };

  const handleAdd = () => {
    if (role && formData.title && formData.value) {
      const newItem: DashboardData = {
        id: Date.now().toString(),
        title: formData.title,
        value: formData.value,
        change: formData.change || undefined,
        date: new Date().toLocaleDateString('uz-UZ')
      };
      storage.addData(role, newItem);
      loadData();
      setFormData({ title: '', value: '', change: '' });
      setIsAddOpen(false);
    }
  };

  const handleEdit = () => {
    if (role && editingItem && formData.title && formData.value) {
      storage.updateData(role, editingItem.id, {
        title: formData.title,
        value: formData.value,
        change: formData.change || undefined
      });
      loadData();
      setFormData({ title: '', value: '', change: '' });
      setEditingItem(null);
      setIsEditOpen(false);
    }
  };

  const handleDelete = (id: string) => {
    if (role && confirm('Ushbu ma\'lumotni o\'chirmoqchimisiz?')) {
      storage.deleteData(role, id);
      loadData();
    }
  };

  const openEditDialog = (item: DashboardData) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      value: item.value.toString(),
      change: item.change || ''
    });
    setIsEditOpen(true);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 md:mb-2">Ma'lumotlar</h2>
          <p className="text-sm md:text-base text-gray-600">Ma'lumotlarni boshqarish va tahrirlash</p>
        </div>

        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Yangi qo'shish
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Yangi ma'lumot qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Sarlavha</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Sarlavhani kiriting"
                />
              </div>
              <div>
                <Label htmlFor="value">Qiymat</Label>
                <Input
                  id="value"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  placeholder="Qiymatni kiriting"
                />
              </div>
              <div>
                <Label htmlFor="change">O'zgarish (ixtiyoriy)</Label>
                <Input
                  id="change"
                  value={formData.change}
                  onChange={(e) => setFormData({ ...formData, change: e.target.value })}
                  placeholder="Masalan: +15%"
                />
              </div>
              <Button onClick={handleAdd} className="w-full">Qo'shish</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Barcha Ma'lumotlar</CardTitle>
        </CardHeader>
        <CardContent>
          {data.length === 0 ? (
            <div className="text-center py-8 md:py-12">
              <p className="text-sm md:text-base text-gray-600 mb-4">Hozircha ma'lumotlar yo'q</p>
              <Button onClick={() => setIsAddOpen(true)} size="sm">
                <Plus className="mr-2 h-4 w-4" />
                Birinchi ma'lumotni qo'shish
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sarlavha</TableHead>
                  <TableHead>Qiymat</TableHead>
                  <TableHead>O'zgarish</TableHead>
                  <TableHead>Sana</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell>{item.value}</TableCell>
                    <TableCell>{item.change || '-'}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditDialog(item)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ma'lumotni tahrirlash</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-title">Sarlavha</Label>
              <Input
                id="edit-title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-value">Qiymat</Label>
              <Input
                id="edit-value"
                value={formData.value}
                onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-change">O'zgarish (ixtiyoriy)</Label>
              <Input
                id="edit-change"
                value={formData.change}
                onChange={(e) => setFormData({ ...formData, change: e.target.value })}
              />
            </div>
            <Button onClick={handleEdit} className="w-full">Saqlash</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}