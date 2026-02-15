import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storage } from '@/lib/storage';
import { Report } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, Plus, Eye, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Reports() {
  const { role } = useParams();
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  useEffect(() => {
    if (role) {
      loadReports();
    }
  }, [role]);

  const loadReports = () => {
    if (role) {
      const loadedReports = storage.getReports(role);
      setReports(loadedReports);
    }
  };

  const handleDelete = (id: string) => {
    if (role && confirm('Ushbu hisobotni o\'chirmoqchimisiz?')) {
      storage.deleteReport(role, id);
      loadReports();
    }
  };

  const handleView = (report: Report) => {
    setSelectedReport(report);
    setIsViewOpen(true);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 md:mb-2">Hisobotlar</h2>
          <p className="text-sm md:text-base text-gray-600">Barcha hisobotlarni ko'rish va boshqarish</p>
        </div>

        <Link to={`/dashboard/${role}/new-report`} className="w-full sm:w-auto">
          <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto" size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Yangi hisobot
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Barcha Hisobotlar</CardTitle>
        </CardHeader>
        <CardContent>
          {reports.length === 0 ? (
            <div className="text-center py-8 md:py-12">
              <FileText className="h-10 w-10 md:h-12 md:w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm md:text-base text-gray-600 mb-4">Hozircha hisobotlar yo'q</p>
              <Link to={`/dashboard/${role}/new-report`}>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Birinchi hisobotni yaratish
                </Button>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sarlavha</TableHead>
                  <TableHead>Muallif</TableHead>
                  <TableHead>Sana</TableHead>
                  <TableHead>Holat</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.title}</TableCell>
                    <TableCell>{report.author}</TableCell>
                    <TableCell>{report.date}</TableCell>
                    <TableCell>
                      <Badge variant={report.status === 'published' ? 'default' : 'secondary'}>
                        {report.status === 'published' ? 'Nashr etilgan' : 'Qoralama'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleView(report)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(report.id)}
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

      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedReport?.title}</DialogTitle>
          </DialogHeader>
          {selectedReport && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Muallif: {selectedReport.author}</span>
                <span>Sana: {selectedReport.date}</span>
              </div>
              <div className="prose max-w-none">
                <p className="whitespace-pre-wrap">{selectedReport.content}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}