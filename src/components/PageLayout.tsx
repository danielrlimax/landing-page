import { ReactNode } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  title: string;
  subtitle?: string;
  children: ReactNode;
  breadcrumb?: string;
}

export function PageLayout({ title, subtitle, children, breadcrumb }: Props) {
  return (
    <div className="pt-20 md:pt-24">
      {/* Page Header */}
      <div className="bg-surface border-b border-black/[0.04]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20">
          <AnimatedSection>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-dark transition-colors mb-6 group"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
              {breadcrumb || 'Voltar ao início'}
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-dark">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-muted text-base md:text-lg leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </AnimatedSection>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20">
        {children}
      </div>
    </div>
  );
}
