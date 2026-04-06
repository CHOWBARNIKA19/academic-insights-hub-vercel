import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { getStudentById, getPerformanceRemark, getSubjectsForSemester } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, User, Percent, BookOpen, Trophy, FolderOpen, Download, FileText, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, Area, AreaChart } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { exportStudentPDF, exportSemesterPDF } from '@/utils/exportUtils';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

const StudentDetail = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const student = getStudentById(studentId || '');
  const [selectedSem, setSelectedSem] = useState<number>(1);

  const remark = student ? getPerformanceRemark(student) : null;

  useEffect(() => {
    if (remark?.isHighRisk) {
      toast.error('🚨 HIGH RISK STUDENT', {
        description: remark.text,
        duration: 8000,
      });
    }
  }, [studentId]);

  if (!student || !remark) {
    return (
      <DashboardLayout title="Student Not Found">
        <div className="text-center py-20">
          <p className="text-muted-foreground">Student not found.</p>
          <Button variant="outline" onClick={() => navigate(-1)} className="mt-4">Go Back</Button>
        </div>
      </DashboardLayout>
    );
  }

  const statCards = [
    { label: 'Attendance', value: `${student.attendance}%`, icon: Percent, color: student.attendance >= 75 ? 'text-success' : 'text-destructive' },
    { label: 'CGPA', value: student.cgpa.toFixed(2), icon: BookOpen, color: student.cgpa >= 7 ? 'text-success' : student.cgpa >= 5 ? 'text-warning' : 'text-destructive' },
    { label: 'Projects', value: student.projects, icon: FolderOpen, color: 'text-primary' },
    { label: 'Competitions', value: student.competitions, icon: Trophy, color: 'text-accent' },
  ];

  const semGrades = student.semesterGrades?.[selectedSem] || [];

  const remarkBg = remark.type === 'destructive'
    ? 'bg-destructive/10 border-destructive/30'
    : remark.type === 'success'
    ? 'bg-success/10 border-success/30'
    : remark.type === 'warning'
    ? 'bg-warning/10 border-warning/30'
    : 'bg-info/10 border-info/30';

  return (
    <DashboardLayout title={`${student.name} — Analytics`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="text-muted-foreground">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => exportStudentPDF(student)}>
              <FileText className="w-4 h-4 mr-1" /> Full Report PDF
            </Button>
            <Button size="sm" variant="outline" onClick={() => exportSemesterPDF(student, selectedSem)}>
              <Download className="w-4 h-4 mr-1" /> Sem {selectedSem} PDF
            </Button>
          </div>
        </div>

        {/* High Risk Alert Banner */}
        {remark.isHighRisk && (
          <div className="mb-4 p-4 rounded-lg bg-destructive/15 border-2 border-destructive/40 flex items-center gap-3 animate-pulse">
            <AlertTriangle className="w-6 h-6 text-destructive shrink-0" />
            <div>
              <p className="font-display font-bold text-destructive">HIGH RISK ALERT</p>
              <p className="text-sm text-destructive/80">This student requires immediate academic intervention.</p>
            </div>
          </div>
        )}

        {/* Student Info */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center">
                <User className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-display font-bold text-foreground">{student.name}</h2>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                  <span>{student.rollNo}</span>
                  <span>{student.email}</span>
                  <span>{student.contact}</span>
                  <span>{student.department} — Year {student.year}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map(stat => (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className={`text-xl font-display font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-display">SGPA per Semester</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={student.academicGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 88%)" />
                  <XAxis dataKey="sem" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="gpa" fill="hsl(215, 80%, 48%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-display">Academic Growth</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={student.academicGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 88%)" />
                  <XAxis dataKey="sem" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 10]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="gpa" stroke="hsl(175, 55%, 42%)" fill="hsl(175, 55%, 42%)" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2"><CardTitle className="text-sm font-display">Projects & Competitions Growth</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={student.projectGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 88%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="projects" stroke="hsl(265, 60%, 55%)" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="competitions" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Semester-wise Subject Grades */}
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-display">Subject-wise Grades</CardTitle>
              <Select value={String(selectedSem)} onValueChange={v => setSelectedSem(Number(v))}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: student.year * 2 }, (_, i) => (
                    <SelectItem key={i + 1} value={String(i + 1)}>Semester {i + 1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {semGrades.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="text-center">Credits</TableHead>
                    <TableHead className="text-right">Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {semGrades.map(g => (
                    <TableRow key={g.code}>
                      <TableCell className="font-mono text-xs">{g.code}</TableCell>
                      <TableCell>{g.name}</TableCell>
                      <TableCell className="text-center">{g.credits}</TableCell>
                      <TableCell className={`text-right font-bold ${g.grade >= 7 ? 'text-success' : g.grade >= 5 ? 'text-warning' : 'text-destructive'}`}>
                        {g.grade.toFixed(1)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No grades available for this semester.</p>
            )}
          </CardContent>
        </Card>

        {/* Enhanced Remark */}
        <Card className={`border-2 ${remarkBg}`}>
          <CardContent className="p-5">
            <div className="flex items-start gap-3 mb-3">
              <Badge variant={remark.type === 'success' ? 'default' : remark.type === 'destructive' ? 'destructive' : 'secondary'} className="mt-0.5 shrink-0 text-xs">
                {remark.isHighRisk ? '🚨 HIGH RISK' : 'Remark'}
              </Badge>
              <p className="text-sm text-foreground font-semibold">{remark.text}</p>
            </div>
            {remark.details.length > 0 && (
              <div className="ml-0 mt-2 space-y-1">
                {remark.details.map((d, i) => (
                  <p key={i} className="text-xs text-muted-foreground pl-2 border-l-2 border-muted">{d}</p>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default StudentDetail;
