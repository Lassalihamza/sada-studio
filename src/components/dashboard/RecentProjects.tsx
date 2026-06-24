import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { ProjectCard } from './ProjectCard';
import { EmptyState } from './EmptyState';
import { ArrowLeft, ArrowRight, FolderSync } from 'lucide-react';
import { MockProject } from '../../lib/mock/dashboard';

interface RecentProjectsProps {
  projects: MockProject[];
  onOpen: (id: string) => void;
  onRegenerate: (id: string) => void;
  onDeleteRequest: (id: string) => void;
  onTriggerUpload: () => void;
  id?: string;
}

export const RecentProjects: React.FC<RecentProjectsProps> = ({
  projects,
  onOpen,
  onRegenerate,
  onDeleteRequest,
  onTriggerUpload,
  id,
}) => {
  const { isRtl, t } = useLanguage();

  return (
    <div id={id || 'dashboard-recent-projects'} className="w-full">
      {/* Grid Headers */}
      <div className="flex items-center justify-between mb-5 select-none">
        {/* Left Link */}
        <button
          onClick={() => alert(isRtl ? 'سيتم قريبًا ربط هذه الصفحة بمستودع بيانات Supabase الكامل.' : 'Full Supabase repository binding coming soon.')}
          className="flex items-center gap-1.5 text-xs font-semibold text-primary-orange hover:opacity-80 transition-all cursor-pointer"
        >
          <span>{isRtl ? 'عرض جميع المشاريع' : 'View All Projects'}</span>
          {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
        </button>

        {/* Right Title */}
        <div className="flex items-center gap-2">
          <FolderSync className="w-4 h-4 text-primary-orange" />
          <h2 className="text-base md:text-lg font-bold text-white">
            {isRtl ? 'مشاريعي الفعالة الأخيرة' : 'Active Podcast Tracks'}
          </h2>
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState onTriggerUpload={onTriggerUpload} />
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={onOpen}
                onRegenerate={onRegenerate}
                onDeleteRequest={onDeleteRequest}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};
