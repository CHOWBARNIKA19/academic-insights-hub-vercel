import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { departments, years, getStudents, getPerformanceRemark } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Users, Search, Download, FileSpreadsheet, AlertTriangle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { exportStudentsCSV, exportStudentsExcel } from '@/utils/exportUtils';

const StudentList = () => {
  const { deptId, yearId } = useParams();
  const navigate = useNavigate();
  const dept = departments.find(d => d.id === deptId);
  const year = years.find(y => y.id === Number(yearId));
  const students = getStudents(deptId || '', Number(yearId));

  const [searchQuery, setSearchQuery] = useState('');
  const [cgpaFilter, setCgpaFilter] = useState<string>('all');
  const [attendanceFilter, setAttendanceFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);

      let matchesCgpa = true;
      if (cgpaFilter === 'above8') matchesCgpa = s.cgpa >= 8;
      else if (cgpaFilter === '6to8') matchesCgpa = s.cgpa >= 6 && s.cgpa < 8;
      else if (cgpaFilter === 'below6') matchesCgpa = s.cgpa < 6;

      let matchesAttendance = true;
      if (attendanceFilter === 'above85') matchesAttendance = s.attendance >= 85;
      else if (attendanceFilter === '75to85') matchesAttendance = s.attendance >= 75 && s.attendance < 85;
      else if (attendanceFilter === 'below75') matchesAttendance = s.attendance < 75;

      let matchesRisk = true;
      if (riskFilter === 'high') matchesRisk = getPerformanceRemark(s).isHighRisk;
      else if (riskFilter === 'safe') matchesRisk = !getPerformanceRemark(s).isHighRisk;

      return matchesSearch && matchesCgpa && matchesAttendance && matchesRisk;
    });
  }, [students, searchQuery, cgpaFilter, attendanceFilter, riskFilter]);

  const highRiskCount = students.filter(s => getPerformanceRemark(s).isHighRisk).length;

  return (
    <DashboardLayout title={`${dept?.short} — ${year?.name} Students`}>
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" size="sm" onClick={() => navigate(`/teacher/${deptId}`)} className="mb-4 text-muted-foreground">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Year Selection
        </Button>

        {/* High Risk Alert */}
        {highRiskCount > 0 && (
          <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/30 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
            <p className="text-sm font-medium text-destructive">{highRiskCount} high-risk student(s) detected — immediate attention required</p>
          </div>
        )}

        {/* Search & Filters */}
        <Card className="mb-4">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search by name, roll no, or email..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
              </div>
              <Select value={cgpaFilter} onValueChange={setCgpaFilter}>
                <SelectTrigger className="w-40"><SelectValue placeholder="CGPA" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All CGPA</SelectItem>
                  <SelectItem value="above8">CGPA ≥ 8</SelectItem>
                  <SelectItem value="6to8">CGPA 6–8</SelectItem>
                  <SelectItem value="below6">CGPA &lt; 6</SelectItem>
                </SelectContent>
              </Select>
              <Select value={attendanceFilter} onValueChange={setAttendanceFilter}>
                <SelectTrigger className="w-44"><SelectValue placeholder="Attendance" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Attendance</SelectItem>
                  <SelectItem value="above85">≥ 85%</SelectItem>
                  <SelectItem value="75to85">75–85%</SelectItem>
                  <SelectItem value="below75">&lt; 75%</SelectItem>
                </SelectContent>
              </Select>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-36"><SelectValue placeholder="Risk" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Students</SelectItem>
                  <SelectItem value="high">⚠ High Risk</SelectItem>
                  <SelectItem value="safe">✅ Safe</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="font-display flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                {dept?.short} — {year?.name} Students
              </CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">{filteredStudents.length} of {students.length}</span>
                <Button size="sm" variant="outline" onClick={() => exportStudentsCSV(filteredStudents)}>
                  <Download className="w-3 h-3 mr-1" /> CSV
                </Button>
                <Button size="sm" variant="outline" onClick={() => exportStudentsExcel(filteredStudents)}>
                  <FileSpreadsheet className="w-3 h-3 mr-1" /> Excel
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Roll No</TableHead>
                  <TableHead className="hidden md:table-cell">Email</TableHead>
                  <TableHead className="hidden sm:table-cell">Attendance</TableHead>
                  <TableHead className="text-right">CGPA</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents.map(student => {
                  const r = getPerformanceRemark(student);
                  return (
                    <TableRow key={student.id} className="cursor-pointer hover:bg-muted/50" onClick={() => navigate(`/student/${student.id}`)}>
                      <TableCell className="font-medium">{student.name}</TableCell>
                      <TableCell className="text-muted-foreground">{student.rollNo}</TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground text-sm">{student.email}</TableCell>
                      <TableCell className={`hidden sm:table-cell font-medium ${student.attendance >= 75 ? 'text-success' : 'text-destructive'}`}>
                        {student.attendance}%
                      </TableCell>
                      <TableCell className={`text-right font-semibold ${student.cgpa >= 7 ? 'text-success' : student.cgpa >= 5 ? 'text-warning' : 'text-destructive'}`}>
                        {student.cgpa.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center">
                        {r.isHighRisk ? (
                          <Badge variant="destructive" className="text-[10px]">HIGH RISK</Badge>
                        ) : r.type === 'success' ? (
                          <Badge className="text-[10px] bg-success text-success-foreground">Good</Badge>
                        ) : (
                          <Badge variant="secondary" className="text-[10px]">Average</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredStudents.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">No students match the filters.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentList;
