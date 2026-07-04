'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Card as CardAtom, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/atoms/Card';
import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import {
  Star,
  Clock,
  Users,
  BookOpen,
  GraduationCap,
  CheckCircle,
  User,
  Calendar,
} from 'lucide-react';

export interface CourseCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  image?: string;
  instructor?: string;
  duration?: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  price?: number;
  originalPrice?: number;
  rating?: number;
  studentsCount?: number;
  category?: string;
  onEnroll?: () => void;
}

export const CourseCard = forwardRef<HTMLDivElement, CourseCardProps>(
  (
    {
      title,
      description,
      image,
      instructor,
      duration,
      level,
      price,
      originalPrice,
      rating,
      studentsCount,
      category,
      onEnroll,
      className,
      ...props
    },
    ref
  ) => {
    const levelVariants = {
      Beginner: 'success' as const,
      Intermediate: 'warning' as const,
      Advanced: 'error' as const,
    };

    return (
      <CardAtom
        ref={ref}
        variant="interactive"
        padding="none"
        className={cn('overflow-hidden flex flex-col h-full', className)}
        {...props}
      >
        {image && (
          <div className="relative aspect-video overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
            {category && (
              <Badge variant="primary" className="absolute top-3 left-3">
                {category}
              </Badge>
            )}
            {level && (
              <Badge
                variant={levelVariants[level]}
                className="absolute top-3 right-3"
              >
                {level}
              </Badge>
            )}
          </div>
        )}
        <CardContent className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            {rating && (
              <span className="flex items-center gap-1 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                <Star className="w-4 h-4 text-warning-500 fill-current" />
                {rating}
              </span>
            )}
            {studentsCount && (
              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                ({formatNumber(studentsCount)} students)
              </span>
            )}
          </div>
          <CardTitle className="text-lg line-clamp-2">{title}</CardTitle>
          <CardDescription className="line-clamp-2 mt-2">{description}</CardDescription>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
            {instructor && (
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {instructor}
              </span>
            )}
            {duration && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {duration}
              </span>
            )}
          </div>
        </CardContent>
        <CardFooter className="px-5 pb-5 pt-0">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-baseline gap-2">
              {price !== undefined && (
                <>
                  {originalPrice && originalPrice > price ? (
                    <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                      {formatCurrency(price)}
                    </span>
                  ) : (
                    <span className="text-lg font-bold text-neutral-900 dark:text-neutral-50">
                      {formatCurrency(price)}
                    </span>
                  )}
                  {originalPrice && originalPrice > price && (
                    <span className="text-sm line-through text-neutral-400 dark:text-neutral-500">
                      {formatCurrency(originalPrice)}
                    </span>
                  )}
                </>
              )}
              {price === 0 && (
                <Badge variant="success" size="sm">Free</Badge>
              )}
            </div>
            <Button
              size="sm"
              variant={price === 0 ? 'primary' : 'outline'}
              onClick={onEnroll}
              className="flex-1 sm:flex-none"
            >
              {price === 0 ? 'Enroll Free' : 'Enroll Now'}
            </Button>
          </div>
        </CardFooter>
      </CardAtom>
    );
  }
);

CourseCard.displayName = 'CourseCard';

export interface FacultyCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  designation: string;
  department?: string;
  image?: string;
  experience?: string;
  qualification?: string;
  rating?: number;
  studentsCount?: number;
  coursesCount?: number;
  specializations?: string[];
  onClick?: () => void;
}

export const FacultyCard = forwardRef<HTMLDivElement, FacultyCardProps>(
  (
    {
      name,
      designation,
      department,
      image,
      experience,
      qualification,
      rating,
      studentsCount,
      coursesCount,
      specializations,
      onClick,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <CardAtom
        ref={ref}
        variant="interactive"
        padding="none"
        className={cn('overflow-hidden flex flex-col h-full', onClick && 'cursor-pointer', className)}
        onClick={onClick}
        {...props}
      >
        <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30">
              <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                {name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
          )}
          {department && (
            <Badge variant="primary" className="absolute bottom-3 left-3">
              {department}
            </Badge>
          )}
        </div>
        <CardContent className="p-5 flex-1 flex flex-col">
          <CardTitle className="text-lg">{name}</CardTitle>
          <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-1">{designation}</p>
          {qualification && (
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-2">{qualification}</p>
          )}
          <div className="flex flex-wrap gap-2 mb-3">
            {experience && (
              <Badge variant="outline" size="sm">
                <Clock className="w-3 h-3 mr-1" />
                {experience}
              </Badge>
            )}
            {rating && (
              <Badge variant="outline" size="sm">
                <Star className="w-3 h-3 mr-1 fill-warning-500" />
                {rating}
              </Badge>
            )}
          </div>
          {specializations && specializations.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {specializations.slice(0, 3).map((spec, i) => (
                <Badge key={i} variant="secondary" size="xs">
                  {spec}
                </Badge>
              ))}
              {specializations.length > 3 && (
                <Badge variant="outline" size="xs">
                  +{specializations.length - 3} more
                </Badge>
              )}
            </div>
          )}
        </CardContent>
        {(studentsCount !== undefined || coursesCount !== undefined) && (
          <CardFooter className="px-5 pb-5 pt-0 border-t border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center justify-between text-sm text-neutral-500 dark:text-neutral-400">
              {studentsCount !== undefined && (
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {formatNumber(studentsCount)} students
                </span>
              )}
              {coursesCount !== undefined && (
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {coursesCount} courses
                </span>
              )}
            </div>
          </CardFooter>
        )}
      </CardAtom>
    );
  }
);

FacultyCard.displayName = 'FacultyCard';

export interface BatchCardProps extends HTMLAttributes<HTMLDivElement> {
  courseName: string;
  faculty: string;
  startDate: Date | string;
  endDate: Date | string;
  duration: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  timing: string;
  seatsAvailable: number;
  totalSeats: number;
  fees: number;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';
  category?: string;
  onEnroll?: () => void;
}

export const BatchCard = forwardRef<HTMLDivElement, BatchCardProps>(
  (
    {
      courseName,
      faculty,
      startDate,
      endDate,
      duration,
      mode,
      timing,
      seatsAvailable,
      totalSeats,
      fees,
      status,
      category,
      onEnroll,
      className,
      ...props
    },
    ref
  ) => {
    const statusVariants = {
      Upcoming: 'primary' as const,
      Ongoing: 'success' as const,
      Completed: 'default' as const,
      Cancelled: 'error' as const,
    };

    const modeVariants = {
      Online: 'secondary' as const,
      Offline: 'success' as const,
      Hybrid: 'warning' as const,
    };

    const seatsPercentage = (seatsAvailable / totalSeats) * 100;
    const isLowSeats = seatsPercentage < 20;

    return (
      <CardAtom
        ref={ref}
        variant="interactive"
        padding="none"
        className={cn('overflow-hidden flex flex-col h-full', className)}
        {...props}
      >
        <div className="p-5">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              {category && (
                <Badge variant="primary" size="sm" className="mb-2">
                  {category}
                </Badge>
              )}
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 line-clamp-1">
                {courseName}
              </h3>
            </div>
            <Badge variant={statusVariants[status]} size="sm">
              {status}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <User className="w-4 h-4 flex-shrink-0" />
              <span>{faculty}</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <Calendar className="w-4 h-4 flex-shrink-0" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <Clock className="w-4 h-4 flex-shrink-0" />
              <span>{timing}</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <Badge variant={modeVariants[mode]} size="xs">
                {mode}
              </Badge>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-300',
                    isLowSeats ? 'bg-error-500' : 'bg-primary-500'
                  )}
                  style={{ width: `${seatsPercentage}%` }}
                />
              </div>
              <span className={cn('text-sm font-medium', isLowSeats ? 'text-error-600' : 'text-neutral-700')}>
                {seatsAvailable}/{totalSeats} seats
              </span>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-neutral-900 dark:text-neutral-50">
                {formatCurrency(fees)}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {formatDate(startDate)} - {formatDate(endDate)}
              </p>
            </div>
          </div>
        </div>
        <CardFooter className="px-5 pb-5 pt-0">
          <Button
            fullWidth
            size="sm"
            variant={seatsAvailable > 0 ? 'primary' : 'outline'}
            disabled={seatsAvailable === 0 || status !== 'Upcoming' && status !== 'Ongoing'}
            onClick={onEnroll}
          >
            {seatsAvailable === 0 ? 'Full' : status === 'Upcoming' ? 'Enroll Now' : 'Join Now'}
          </Button>
        </CardFooter>
      </CardAtom>
    );
  }
);

BatchCard.displayName = 'BatchCard';

function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}