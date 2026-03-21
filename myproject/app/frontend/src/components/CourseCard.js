import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useLanguage } from '../contexts/LanguageContext';
import { User, Clock } from 'lucide-react';

export const CourseCard = ({ course, onEnroll }) => {
  const { t } = useLanguage();

  const levelColors = {
    beginner: 'bg-green-100 text-green-800 border-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    advanced: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <Card 
      className="group hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-primary/20 transition-all duration-300 overflow-hidden"
      data-testid="course-card"
    >
      <div className="h-2 bg-gradient-to-r from-violet-600 to-indigo-600"></div>
      
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <Badge className={levelColors[course.level]}>
            {t(`courses.${course.level}`)}
          </Badge>
          <Badge variant="outline" className="font-semibold text-primary">
            {course.price}₸
          </Badge>
        </div>
        <CardTitle className="font-manrope font-bold text-xl group-hover:text-primary transition-colors">
          {course.title}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <User className="h-4 w-4 mr-2" />
            <span>{course.teacher_name}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-4 w-4 mr-2" />
            <span>{course.schedule}</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex gap-2">
        <Link to={`/courses/${course.id}`} className="flex-1">
          <Button 
            variant="outline" 
            className="w-full rounded-full"
            data-testid="view-course-button"
          >
            {t('courses.view_details')}
          </Button>
        </Link>
        {onEnroll && (
          <Button 
            onClick={() => onEnroll(course.id)}
            className="flex-1 rounded-full shadow-[0_4px_14px_0_rgba(139,92,246,0.39)] hover:scale-105 transition-transform"
            data-testid="enroll-button"
          >
            {t('courses.enroll')}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
