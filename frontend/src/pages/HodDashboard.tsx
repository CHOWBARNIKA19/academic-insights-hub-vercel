import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { departments, years, getStudents, getPerformanceRemark } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Users, AlertTriangle, BookOpen, Search, Download, FileSpreadsheet, TrendingUp } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { exportStudentsCSV, exportStudentsExcel } from '@/utils/exportUtils';
import { useState, useMemo } from 'react';

const HodDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const deptId = user?.department?.toLowerCase() || '';
  const dept = departments.find(d => d.id === deptId);

  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const allDeptStudents = useMemo(() => {
    const all = [];
    for (const y of years) {
      all.push(...getStudents(deptId, y.id));
    }
    return all;
  }, [deptId]);

  const filtered = useMemo(() => {
    return allDeptStudents.filter(s => {
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q);
      const matchYear = selectedYear === 'all' || s.year === Number(selectedYear);
      const r = getPerformanceRemark(s);
      const matchRisk = riskFilter === 'all' || (riskFilter === 'high' && r.isHighRisk) || (riskFilter === 'safe' && !r.isHighRisk);
      return matchSearch && matchYear && matchRisk;
    });
  }, [allDeptStudents, searchQuery, selectedYear, riskFilter]);

  const highRiskTotal = allDeptStudents.filter(s => getPerformanceRemark(s).isHighRisk).length;
  const avgCgpa = allDeptStudents.length > 0 ? (allDeptStudents.reduce((a, s) => a + s.cgpa, 0) / allDeptStudents.length).toFixed(2) : '0';
  const avgAttendance = allDeptStudents.length > 0 ? (allDeptStudents.reduce((a, s) => a + s.attendance, 0) / allDeptStudents.length).toFixed(1) : '0';

  return (
    <DashboardLayout title={`HOD — ${dept?.name || ''}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <span className="text-2xl">{dept?.icon}</span> {dept?.short} Department Overview
          </h2>
          <p className="text-muted-foreground mt-1">Head of Department Dashboard</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card><CardContent className="p-4"><Users className="w-5 h-5 text-primary mb-1" /><p className="text-2xl font-display font-bold">{allDeptStudents.length}</p><p className="text-xs text-muted-foreground">Total Students</p></CardContent></Card>
          <Card><CardContent className="p-4"><BookOpen className="w-5 h-5 text-secondary mb-1" /><p className="text-2xl font-display font-bold">{avgCgpa}</p><p className="text-xs text-muted-foreground">Avg. CGPA</p></CardContent></Card>
          <Card><CardContent className="p-4"><TrendingUp className="w-5 h-5 text-info mb-1" /><p className="text-2xl font-display font-bold">{avgAttendance}%</p><p className="text-xs text-muted-foreground">Avg. Attendance</p></CardContent></Card>
          <Card className={highRiskTotal > 0 ? 'border-destructive/30' : ''}>
            <CardContent className="p-4">
              <AlertTriangle className={`w-5 h-5 mb-1 ${highRiskTotal > 0 ? 'text-destructive' : 'text-success'}`} />
              <p className={`text-2xl font-display font-bold ${highRiskTotal > 0 ? 'text-destructive' : 'text-success'}`}>{highRiskTotal}</p>
              <p className="text-xs text-muted-foreground">High Risk Students</p>
            </CardContent>
          </Card>
        </div>

        {/* Year-wise quick links */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {years.map(y => {
            const ys = getStudents(deptId, y.id);
            return (
              <Card key={y.id} className="cursor-pointer hover:shadow-card transition-shadow" onClick={() => navigate(`/teacher/${deptId}/year/${y.id}`)}>
                <CardContent className="p-4 text-center">
                  <p className="font-display font-bold">{y.name}</p>
                  <p className="text-sm text-muted-foreground">{ys.length} students</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Search & Filters */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search students..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
              </div>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  {years.map(y => <SelectItem key={y.id} value={String(y.id)}>{y.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="high">⚠ High Risk</SelectItem>
                  <SelectItem value="safe">✅ Safe</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => exportStudentsCSV(filtered)}><Download className="w-3 h-3 mr-1" /> CSV</Button>
                <Button size="sm" variant="outline" onClick={() => exportStudentsExcel(filtered)}><FileSpreadsheet className="w-3 h-3 mr-1" /> Excel</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student Table */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-sm">{filtered.length} Students</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Roll No</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead className="hidden md:table-cell">Attendance</TableHead>
                  <TableHead className="text-right">CGPA</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.slice(0, 50).map(student => {
                  const r = getPerformanceRemark(student);
                  return (
                    <TableRow key={student.id} className="cursor-pointer hover:bg-muted/50" onClick={() => navigate(`/student/${student.id}`)}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell className="text-muted-foreground">{student.rollNo}</TableCell>
                      <TableCell>Year {student.year}</TableCell>
                      <TableCell className={`hidden md:table-cell font-medium ${student.attendance >= 75 ? 'text-success' : 'text-destructive'}`}>{student.attendance}%</TableCell>
                      <TableCell className={`text-right font-semibold ${student.cgpa >= 7 ? 'text-success' : student.cgpa >= 5 ? 'text-warning' : 'text-destructive'}`}>{student.cgpa.toFixed(2)}</TableCell>
                      <TableCell className="text-center">
                        {r.isHighRisk ? <Badge variant="destructive" className="text-[10px]">HIGH RISK</Badge> : r.type === 'success' ? <Badge className="text-[10px] bg-success text-success-foreground">Good</Badge> : <Badge variant="secondary" className="text-[10px]">Average</Badge>}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default HodDashboard;
