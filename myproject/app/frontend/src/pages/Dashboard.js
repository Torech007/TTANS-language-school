import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { Plus, Video, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Dashboard = () => {
  const { user, token } = useAuth();
  const { t } = useLanguage();
  const [myCourses, setMyCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    language: 'English',
    level: 'beginner',
    price: '',
    schedule: '',
    zoom_link: ''
  });

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/my-courses`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMyCourses(response.data);
    } catch (error) {
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingCourse) {
        await axios.put(
          `${API_URL}/courses/${editingCourse.id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          `${API_URL}/courses`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      
      toast.success(t('common.success'));
      setDialogOpen(false);
      resetForm();
      fetchMyCourses();
    } catch (error) {
      toast.error(error.response?.data?.detail || t('common.error'));
    }
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm(t('common.delete') + '?')) return;
    
    try {
      await axios.delete(`${API_URL}/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(t('common.success'));
      fetchMyCourses();
    } catch (error) {
      toast.error(t('common.error'));
    }
  };

  const openEditDialog = (course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      language: course.language,
      level: course.level,
      price: course.price,
      schedule: course.schedule,
      zoom_link: course.zoom_link || ''
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingCourse(null);
    setFormData({
      title: '',
      description: '',
      language: 'English',
      level: 'beginner',
      price: '',
      schedule: '',
      zoom_link: ''
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="loading-spinner">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-manrope font-bold text-4xl mb-2" data-testid="dashboard-title">
            {t('dashboard.welcome')}, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            {user.role === 'student' ? t('dashboard.student_title') : t('dashboard.teacher_title')}
          </p>
        </div>

        {user.role === 'teacher' && (
          <div className="mb-6">
            <Dialog open={dialogOpen} onOpenChange={(open) => {
              setDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button 
                  className="rounded-full shadow-[0_4px_14px_0_rgba(139,92,246,0.39)]"
                  data-testid="create-course-button"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  {t('dashboard.create_course')}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingCourse ? t('dashboard.edit_course') : t('dashboard.create_course')}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4" data-testid="course-form">
                  <div className="space-y-2">
                    <Label>{t('course_form.title')}</Label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      data-testid="course-title-input"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>{t('course_form.description')}</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                      data-testid="course-description-input"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t('course_form.language')}</Label>
                      <Select value={formData.language} onValueChange={(value) => setFormData({ ...formData, language: value })}>
                        <SelectTrigger data-testid="course-language-select">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Arabic">Arabic / العربية</SelectItem>
                          <SelectItem value="Turkish">Turkish / Türkçe</SelectItem>
                          <SelectItem value="Chinese">Chinese / 中文</SelectItem>
                          <SelectItem value="Kazakh">Kazakh / Қазақша</SelectItem>
                          <SelectItem value="Russian">Russian / Русский</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>{t('course_form.level')}</Label>
                      <Select value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
                        <SelectTrigger data-testid="course-level-select">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">{t('courses.beginner')}</SelectItem>
                          <SelectItem value="intermediate">{t('courses.intermediate')}</SelectItem>
                          <SelectItem value="advanced">{t('courses.advanced')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{t('course_form.price')}</Label>
                      <Input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                        data-testid="course-price-input"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>{t('course_form.schedule')}</Label>
                      <Input
                        value={formData.schedule}
                        onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                        placeholder="Mon, Wed, Fri 18:00"
                        required
                        data-testid="course-schedule-input"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>{t('course_form.zoom_link')}</Label>
                    <Input
                      type="url"
                      value={formData.zoom_link}
                      onChange={(e) => setFormData({ ...formData, zoom_link: e.target.value })}
                      placeholder="https://zoom.us/j/..."
                      data-testid="course-zoom-input"
                    />
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1 rounded-full" data-testid="submit-course-button">
                      {editingCourse ? t('course_form.submit_update') : t('course_form.submit_create')}
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setDialogOpen(false)}
                      className="flex-1 rounded-full"
                    >
                      {t('course_form.cancel')}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        )}

        {myCourses.length === 0 ? (
          <Card className="text-center py-12" data-testid="no-courses-message">
            <CardContent>
              <p className="text-muted-foreground text-lg mb-4">
                {user.role === 'student' ? t('dashboard.no_enrollments') : t('dashboard.no_created')}
              </p>
              {user.role === 'student' && (
                <Link to="/courses">
                  <Button className="rounded-full">
                    {t('dashboard.browse_courses')}
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="courses-grid">
            {myCourses.map(item => {
              const course = user.role === 'student' ? item.course : item;
              
              return (
                <Card key={course.id} className="group hover:shadow-lg transition-all" data-testid="course-item">
                  <div className="h-2 bg-gradient-to-r from-violet-600 to-indigo-600"></div>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className="bg-violet-100 text-violet-800">
                        {t(`courses.${course.level}`)}
                      </Badge>
                      <Badge variant="outline" className="font-semibold">
                        {course.price}₸
                      </Badge>
                    </div>
                    <CardTitle className="font-manrope font-bold text-xl">
                      {course.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {course.description}
                    </p>
                    
                    {user.role === 'student' && item.enrolled_at && (
                      <p className="text-xs text-muted-foreground">
                        {t('dashboard.enrolled_at')}: {format(new Date(item.enrolled_at), 'dd.MM.yyyy')}
                      </p>
                    )}
                    
                    <div className="flex gap-2">
                      {course.zoom_link && (
                        <a href={course.zoom_link} target="_blank" rel="noopener noreferrer" className="flex-1">
                          <Button variant="outline" size="sm" className="w-full rounded-full" data-testid="join-lesson-button">
                            <Video className="mr-2 h-4 w-4" />
                            {t('dashboard.join_lesson')}
                          </Button>
                        </a>
                      )}
                      
                      {user.role === 'teacher' && (
                        <>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => openEditDialog(course)}
                            data-testid="edit-course-button"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDelete(course.id)}
                            className="text-destructive hover:text-destructive"
                            data-testid="delete-course-button"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
