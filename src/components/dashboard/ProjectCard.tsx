import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import { StatusBadge } from './StatusBadge';
import { WaveformMini } from './WaveformMini';
import { Play, FolderOpen, RefreshCw, Trash2, Calendar, Clock } from 'lucide-react';
import { MockProject } from '../../lib/mock/dashboard';

interface ProjectCardProps {
  project: MockProject;
  onOpen: (id: string) => void;
  onRegenerate: (id: string) => void;
  onDeleteRequest: (id: string) => void;
  id?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpen,
  onRegenerate,
  onDeleteRequest,
  id,
}) => {
  const { isRtl, lang } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  // Parse relative hour mock or format date
  const displayDate = project.date;

  return (
    <motion.div
      id={id || `project-card-${project.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="project-card group relative bg-white/[0.025] hover:bg-white/[0.04] border border-white/10 hover:border-primary-orange/20 rounded-2xl overflow-hidden shadow-xl"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      {/* Waveform Visualization area */}
      <WaveformMini
        seed={project.waveformSeed}
        isHovered={isHovered}
        status={project.status}
      />

      {/* Main Body */}
      <div className="p-5 flex flex-col gap-3">
        {/* Row 1: Badges */}
        <div className="flex items-center justify-between">
          <StatusBadge status={project.status} />
          <span className="text-[11px] text-white/40 font-mono">
            ID: {project.id}
          </span>
        </div>

        {/* Row 2: Title */}
        <h3 className="text-sm md:text-base font-semibold leading-relaxed text-bone text-right line-clamp-2 h-10 group-hover:text-primary-orange transition-colors">
          {project.title}
        </h3>

        {/* Row 3: Metadata */}
        <div className="flex items-center justify-start gap-4 text-xs font-mono text-white/50 rtl:flex-row-reverse">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-primary-orange/60" />
            <span>{displayDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary-orange/60" />
            <span>{project.duration}</span>
          </div>
        </div>
      </div>

      {/* Slide-Up Interactive Action Controls Overlay */}
      <div
        className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0B0B0F]/95 via-[#0B0B0F]/90 to-transparent flex items-center justify-center gap-2.5 transition-transform duration-300 transform ${
          isHovered ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <button
          onClick={() => onOpen(project.id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg border border-primary-orange/30 hover:border-primary-orange bg-primary-orange/10 hover:bg-primary-orange/20 text-xs font-semibold text-[#FF7A00] transition-all cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>{isRtl ? 'فتح' : 'Open'}</span>
        </button>

        <button
          onClick={() => onRegenerate(project.id)}
          title={isRtl ? 'إعادة توليد ذكي' : 'Smart Regenerate'}
          className="p-1.5 rounded-lg border border-white/10 hover:border-white/30 text-white/70 hover:text-white transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => onDeleteRequest(project.id)}
          title={isRtl ? 'حذف' : 'Delete'}
          className="p-1.5 rounded-lg border border-red-500/20 hover:border-red-500/50 text-red-400 hover:text-red-500 transition-all cursor-pointer bg-red-950/10"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
};
