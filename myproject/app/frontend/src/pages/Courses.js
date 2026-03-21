import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { CourseCard } from '../components/CourseCard';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner';
import { Filter } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Courses = () => {
  const { user, token } = useAuth();
  const { t } = useLanguage();
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    language: 'all',
    level: 'all'
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [courses, filters]);

  const fetchCourses = async () => {
    try {
      const response = await axios.get(`${API_URL}/courses`);
      setCourses(response.data);
    } catch (error) {
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = courses;
    
    if (filters.language !== 'all') {
      filtered = filtered.filter(course => course.language === filters.language);
    }
    
    if (filters.level !== 'all') {
      filtered = filtered.filter(course => course.level === filters.level);
    }
    
    setFilteredCourses(filtered);
  };

  const handleEnroll = async (courseId) => {
    if (!user) {
      toast.error(t('common.error'));
      return;
    }
    
    if (user.role !== 'student') {
      toast.error('Only students can enroll in courses');
      return;
    }
    
    try {
      await axios.post(
        `${API_URL}/enrollments`,
        { course_id: courseId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(t('common.success'));
    } catch (error) {
      toast.error(error.response?.data?.detail || t('common.error'));
    }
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
        <div className="mb-12">
          <h1 className="font-manrope font-bold text-4xl mb-4" data-testid="courses-title">
            {t('courses.title')}
          </h1>
          
          <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-xl border border-border">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-sm">{t('courses.filter_language')}:</span>
            </div>
            
            <Select value={filters.language} onValueChange={(value) => setFilters({ ...filters, language: value })}>
              <SelectTrigger className="w-[180px]" data-testid="language-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('courses.all')}</SelectItem>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Arabic">Arabic / العربية</SelectItem>
                <SelectItem value="Turkish">Turkish / Türkçe</SelectItem>
                <SelectItem value="Chinese">Chinese / 中文</SelectItem>
                <SelectItem value="Kazakh">Kazakh / Қазақша</SelectItem>
                <SelectItem value="Russian">Russian / Русский</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">{t('courses.filter_level')}:</span>
            </div>
            
            <Select value={filters.level} onValueChange={(value) => setFilters({ ...filters, level: value })}>
              <SelectTrigger className="w-[180px]" data-testid="level-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('courses.all')}</SelectItem>
                <SelectItem value="beginner">{t('courses.beginner')}</SelectItem>
                <SelectItem value="intermediate">{t('courses.intermediate')}</SelectItem>
                <SelectItem value="advanced">{t('courses.advanced')}</SelectItem>
              </SelectContent>
            </Select>
            
            {(filters.language !== 'all' || filters.level !== 'all') && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setFilters({ language: 'all', level: 'all' })}
                data-testid="clear-filters"
              >
                {t('common.cancel')}
              </Button>
            )}
          </div>
        </div>
        
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12" data-testid="no-courses">
            <p className="text-muted-foreground text-lg">{t('courses.no_courses')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="courses-grid">
            {filteredCourses.map(course => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onEnroll={user?.role === 'student' ? handleEnroll : null}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
