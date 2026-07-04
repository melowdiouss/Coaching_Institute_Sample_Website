import {
  GraduationCap,
  CheckCircle,
  Users,
  BookOpen,
  Clock,
  BarChart2,
} from 'lucide-react';

export const stats = [
  { label: 'Students Enrolled', value: 15000, suffix: '+' },
  { label: 'Expert Faculty', value: 120, suffix: '+' },
  { label: 'Selection Rate', value: 94, suffix: '%' },
  { label: 'Years of Excellence', value: 15, suffix: '+' },
];

export const features = [
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Expert Faculty',
    description: 'Learn from IITians, NITians, and medical professionals with decades of teaching experience.',
  },
  {
    icon: <BarChart2 className="w-6 h-6" />,
    title: 'Proven Results',
    description: 'Consistent top ranks in JEE Advanced, NEET, and board exams with 94% selection rate.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Personalized Mentoring',
    description: 'One-on-one doubt sessions, customized study plans, and regular progress tracking.',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Comprehensive Material',
    description: 'Exhaustive study material, video lectures, test series, and previous year papers.',
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Flexible Learning',
    description: 'Online, offline, and hybrid batches with recorded lectures for revision anytime.',
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: 'Regular Assessments',
    description: 'Weekly tests, mock exams, detailed analysis, and All India Rank prediction.',
  },
];
