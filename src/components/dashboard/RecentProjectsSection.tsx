import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Project } from '../../hooks/useProjects';
import { FileAudio, Clock, BarChart3, AlertCircle } from 'lucide-react';

interface RecentProjectsSectionProps {
  projects: Project[];
}

export const RecentProjectsSection: React.FC<RecentProjectsSectionProps> = ({ projects }) => {
  const { isRtl } = useLanguage();
  const navigate = useNavigate();

  const handleOpenProject = (proj: Project) => {
    if (proj.status === 'completed') {
      navigate(`/dashboard/results/${proj.id}`);
    } else if (proj.status === 'processing' || proj.status === 'uploading') {
      navigate(`/dashboard/processing/${proj.id}`);
    } else {
      alert(isRtl ? 'عذراً! فشلت معالجة هذه الحلقة ويجب إعادة رفعها.' : 'This track encountered a processing error. Please re-upload.');
    }
  };

  const getStatusLabel = (status: Project['status']) => {
    switch (status) {
      case 'completed': return isRtl ? 'اكتمل التحليل' : 'Completed';
      case 'processing': return isRtl ? 'جاري المعالجة' : 'Processing';
      case 'uploading': return isRtl ? 'جاري الرفع' : 'Uploading';
      default: return isRtl ? 'خطأ بالتحليل' : 'Failed';
    }
  };

  return (
    <section className="space-y-4 text-right" id="recent-projects-section">
      <div className="recent-projects-section__header flex items-center justify-between">
        <h2 className="recent-projects-section__title">
          {isRtl ? 'مشاريعك الصوتية الأخيرة' : 'Your Recent Podcast Tracks'}
        </h2>
        <span className="recent-projects-section__see-all">
          {isRtl ? 'عرض الكل' : 'View All'}
        </span>
      </div>

      <div className="projects-grid" id="projects-grid-container">
        {projects.map((proj) => (
          <div
            key={proj.id}
            onClick={() => handleOpenProject(proj)}
            className="project-card text-right flex flex-col justify-between group h-48 select-none"
            id={`project-card-${proj.id}`}
          >
            <div>
              {/* Colored status indicator bar */}
              <div 
                className={`project-card__status-bar ${
                  proj.status === 'completed' ? 'project-card__status-bar--completed' :
                  proj.status === 'processing' ? 'project-card__status-bar--processing' :
                  proj.status === 'uploading' ? 'project-card__status-bar--uploading' :
                  'project-card__status-bar--failed'
                }`} 
              />

              <div className="flex items-start justify-between gap-2 overflow-hidden mb-2">
                <FileAudio className="w-5 h-5 shrink-0 text-[#FF7A00]" />
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                  proj.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                  proj.status === 'processing' ? 'bg-amber-500/10 text-amber-400' :
                  proj.status === 'uploading' ? 'bg-blue-500/10 text-blue-400' :
                  'bg-red-500/10 text-red-500'
                }`}>
                  {getStatusLabel(proj.status)}
                </span>
              </div>

              <h3 className="text-white font-bold text-sm line-clamp-2" dir="auto">
                {proj.title}
              </h3>
            </div>

            <div className="flex items-center justify-between text-white/40 text-xs border-t border-white/5 pt-3">
              <span className="font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-white/30" />
                {proj.duration || '25:40'}
              </span>
              <span className="text-[10px] text-white/50 px-1.5 py-0.5 bg-white/5 rounded">
                {proj.language === 'ar' ? (isRtl ? 'عربي' : 'AR') : (isRtl ? 'إنكليزي' : 'EN')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentProjectsSection;
