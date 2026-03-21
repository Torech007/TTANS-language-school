import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import { User, Clock, DollarSign, Video, ArrowLeft } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CourseDetails = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses/${id}`);
      setCourse(response.data);
    } catch (error) {
      toast.error(t('common.error'));
      navigate('/courses');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (user.role !== 'student') {
      toast.error('Only students can enroll');
      return;
    }
    
    try {
      await axios.post(
        `${API_URL}/enrollments`,
        { course_id: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(t('common.success'));
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || t('common.error'));
    }
  };

  if (loading || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="loading-spinner">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const levelColors = {
    beginner: 'bg-green-100 text-green-800 border-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    advanced: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/courses')}
          className="mb-6"
          data-testid="back-button"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('nav.courses')}
        </Button>
        
        <Card className="shadow-xl" data-testid="course-details">
          <div className="h-3 bg-gradient-to-r from-violet-600 to-indigo-600"></div>
          
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="space-y-2">
                <Badge className={levelColors[course.level]}>
                  {t(`courses.${course.level}`)}
                </Badge>
                <h1 className="font-manrope font-bold text-4xl">
                  {course.title}
                </h1>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">
                  {course.price}₸
                </div>
                <div className="text-sm text-muted-foreground">{t('courses.price')}</div>
              </div>
            </div>
            
            <div className="prose max-w-none mb-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {course.description}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center space-x-3 p-4 bg-muted/30 rounded-lg">
                <User className="h-6 w-6 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">{t('courses.teacher')}</div>
                  <div className="font-semibold">{course.teacher_name}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-muted/30 rounded-lg">
                <Clock className="h-6 w-6 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">{t('course_form.schedule')}</div>
                  <div className="font-semibold">{course.schedule}</div>
                </div>
              </div>
            </div>
            
            {course.zoom_link && (
              <div className="mb-8 p-4 bg-violet-50 rounded-lg border border-violet-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Video className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{t('course_form.zoom_link')}</span>
                </div>
                <a 
                  href={course.zoom_link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline break-all"
                >
                  {course.zoom_link}
                </a>
              </div>
            )}
            
            {user?.role === 'student' && (
              <Button 
                onClick={handleEnroll}
                size="lg"
                className="w-full rounded-full py-6 text-lg font-semibold shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:scale-105 transition-transform"
                data-testid="enroll-button"
              >
                {t('courses.enroll')}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CourseDetails;
