import { ReactNode } from 'react';
import { Badge } from '@/components/atoms/Badge';
import { Heading } from '@/components/atoms/Heading';
import { Paragraph } from '@/components/atoms/Paragraph';
import { FadeIn } from '@/components/animations/FadeIn';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  badgeText: string;
  title: string;
  description?: string;
  action?: ReactNode;
  /** Center aligns the badge, title and description. Defaults to false (left aligned) */
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  badgeText,
  title,
  description,
  action,
  centered = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex gap-4 mb-12',
        action
          ? 'flex-col sm:flex-row sm:items-end sm:justify-between'
          : centered
          ? 'flex-col items-center text-center'
          : 'flex-col',
        className
      )}
    >
      <div className={cn(centered && 'flex flex-col items-center text-center')}>
        <FadeIn direction="up">
          <Badge variant="primary" size="md" className="mb-4">
            {badgeText}
          </Badge>
        </FadeIn>
        <FadeIn direction="up" delay={0.1}>
          <Heading size="display-md" weight="bold" align={centered ? 'center' : undefined} className="mb-4">
            {title}
          </Heading>
        </FadeIn>
        {description && (
          <FadeIn direction="up" delay={0.2}>
            <Paragraph
              size="lg"
              color="secondary"
              align={centered ? 'center' : undefined}
              className={cn('max-w-2xl', centered && 'mx-auto')}
            >
              {description}
            </Paragraph>
          </FadeIn>
        )}
      </div>
      {action && (
        <FadeIn direction="up" delay={0.3}>
          {action}
        </FadeIn>
      )}
    </div>
  );
}
