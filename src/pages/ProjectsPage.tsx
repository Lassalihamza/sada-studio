import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useProjects } from '../hooks/useProjects';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase/client';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { PageHeader } from '../components/shared/PageHeader';
import { EmptyState } from '../components/shared/EmptyState';
import { StatusBadge } from '../components/dashboard/StatusBadge';
import { WaveformMini } from '../components/dashboard/WaveformMini';
import { Button } from '../components/ui/Button';
import { Search, Grid, List, Plus, ArrowUpRight, Calendar, Clock, Trash } from 'lucide-react';
import { motion } from 'motion/react';

export const ProjectsPage: React.FC = () => {
  const { isRtl } = useLanguage();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { projects, loading, refresh } = useProjects();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'processing' | 'failed'>('all');
  const [langFilter, setLangFilter] = useState<'all' | 'ar' | 'en'>('all');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  // تحويل بسيط ليتوافق مع الحقول التي يتوقعها هذا التصميم (date, waveformSeed)
  const displayProjects = projects.map((p) => ({
    id: p.id,
    title: p.title,
    date: new Date(p.created_at).toLocaleDateString(isRtl ? 'ar-EG' : 'en-US'),
    duration: p.duration || '—',
    status: p.status === 'pending' || p.status === 'uploading' ? 'processing' : p.status,
    language: p.language,
    waveformSeed: p.id,
  }));

  const handleDeleteProject = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;

    if (confirm(isRtl ? 'هل أنت متأكد من حذف هذه الحلقة الصوتية نهائياً من أرشيفك؟' : 'Are you sure you want to permanently delete this audio trace?')) {
      const { error } = await supabase.from('projects').delete().eq('id', id).eq('user_id', user.id);
      if (error) {
        console.error('[Sada] خطأ في حذف المشروع:', error.message);
        alert(isRtl ? 'فشل الحذف. حاول مجدداً.' : 'Delete failed. Please try again.');
      } else {
        refresh();
      }
    }
  };

  const filteredProjects = displayProjects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    const matchesLang = langFilter === 'all' || project.language === langFilter;
    return matchesSearch && matchesStatus && matchesLang;
  });

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setLangFilter('all');
  };

  if (loading) {
    return (
      <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
        <div className="w-full min-h-[340px] flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-[#FF7A00]/20 border-t-[#FF7A00] animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout searchQuery="" setSearchQuery={() => {}}>
      <PageHeader
        title={isRtl ? 'المكتبة الصوتية' : 'Podcast Archives'}
        description={isRtl ? 'إدارة جميع حلقات البودكاست المرفوعة ومتابعة حالتها والمخرجات التسويقية المرتبطة بها.' : 'Maintain absolute control over raw captures, transcribed drafts, and social materials.'}
        action={
          <Button
            variant="primary"
            onClick={() => navigate('/dashboard/upload')}
            className="flex items-center gap-1.5 h-10 px-4 text-xs font-semibold rounded-xl"
          >
            <Plus className="w-4.5 h-4.5 text-black" />
            <span>{isRtl ? 'رفع حلقة جديدة' : 'Upload Episode'}</span>
          </Button>
        }
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white/[0.015] border border-white/5 p-4 rounded-2xl select-none" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isRtl ? 'البحث بالاسم...' : 'Search title...'}
              className="w-full h-10 pr-10 pl-4 text-xs text-white bg-[#0B0B0F] border border-white/10 rounded-xl focus:border-[#FF7A00] outline-none transition-all placeholder:text-white/20 text-right select-text"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="h-10 px-3 bg-[#0B0B0F] border border-white/10 rounded-xl text-xs text-white/70 outline-none cursor-pointer text-right min-w-[120px]"
          >
            <option value="all">{isRtl ? 'جميع الحالات' : 'All Status'}</option>
            <option value="completed">{isRtl ? 'المكتملة' : 'Completed'}</option>
            <option value="processing">{isRtl ? 'جاري العمل' : 'Processing'}</option>
            <option value="failed">{isRtl ? 'فشلت' : 'Failed'}</option>
          </select>

          <select
            value={langFilter}
            onChange={(e) => setLangFilter(e.target.value as any)}
            className="h-10 px-3 bg-[#0B0B0F] border border-white/10 rounded-xl text-xs text-white/70 outline-none cursor-pointer text-right min-w-[110px]"
          >
            <option value="all">{isRtl ? 'كل اللغات' : 'All Languages'}</option>
            <option value="ar">{isRtl ? 'العربية' : 'Arabic'}</option>
            <option value="en">{isRtl ? 'الإنكليزية' : 'English'}</option>
          </select>
        </div>

        <div className="flex items-center gap-2 sticky shrink-0">
          <button
            onClick={() => setViewType('grid')}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${viewType === 'grid' ? 'bg-[#FF7A00]/15 border-[#FF7A00]/40 text-[#FF7A00]' : 'bg-white/5 border-white/5 text-white/40 hover:text-white'}`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewType('list')}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${viewType === 'list' ? 'bg-[#FF7A00]/15 border-[#FF7A00]/40 text-[#FF7A00]' : 'bg-white/5 border-white/5 text-white/40 hover:text-white'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="w-full min-h-[340px]">
        {filteredProjects.length === 0 ? (
          <EmptyState
            variant={displayProjects.length === 0 ? 'no-projects' : 'no-results'}
            onAction={displayProjects.length === 0 ? () => navigate('/dashboard/upload') : handleClearFilters}
          />
        ) : viewType === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => {
                  if (project.status === 'completed') navigate(`/dashboard/results/${project.id}`);
                  if (project.status === 'processing') navigate(`/dashboard/processing/${project.id}`);
                }}
                className={`group border rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between relative bg-white/[0.01] hover:bg-[#0F0F14] select-none
                  ${project.status === 'completed'
                    ? 'border-white/5 hover:border-[#FF7A00]/30 hover:shadow-[0_12px_40px_rgba(255,122,0,0.03)]'
                    : project.status === 'processing'
                      ? 'border-amber-500/20 hover:border-amber-500/40'
                      : 'border-red-500/10 hover:border-red-500/30'
                  }
                `}
              >
                {project.status === 'completed' && (
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity bg-[#FF7A00]/10 border border-[#FF7A00]/30 h-7 w-7 rounded-lg flex items-center justify-center text-white text-xs">
                    <ArrowUpRight className="w-4 h-4 text-[#FF7A00]" />
                  </div>
                )}

                <div className="w-full relative shrink-0">
                  <WaveformMini seed={project.waveformSeed} isHovered={project.status === 'completed'} status={project.status} />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="text-right">
                    <div className="flex items-center justify-between w-full mb-2">
                      <StatusBadge status={project.status} />
                      <span className="text-[10px] text-white/35 font-mono uppercase bg-white/5 border border-white/5 py-0.5 px-2 rounded">
                        {project.language.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-[#FF7A00] transition-colors line-clamp-2 leading-relaxed">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/5 mt-5 pt-3.5 text-right font-mono text-[11px] text-white/40">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.date}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-white/60">
                      <Clock className="w-3.5 h-3.5 text-white/40" />
                      {project.duration}
                    </span>
                    <button
                      onClick={(e) => handleDeleteProject(project.id, e)}
                      className="p-1 text-white/35 hover:text-red-500 rounded transition-colors cursor-pointer"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3" style={{ direction: isRtl ? 'rtl' : 'ltr' }}>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: isRtl ? 15 : -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                onClick={() => {
                  if (project.status === 'completed') navigate(`/dashboard/results/${project.id}`);
                  if (project.status === 'processing') navigate(`/dashboard/processing/${project.id}`);
                }}
                className={`group border rounded-2xl p-4 cursor-pointer transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/[0.015] hover:bg-[#0F0F14] select-none
                  ${project.status === 'completed'
                    ? 'border-white/5 hover:border-[#FF7A00]/25'
                    : project.status === 'processing'
                      ? 'border-amber-500/10 hover:border-amber-500/35'
                      : 'border-red-500/5 hover:border-red-500/20'
                  }
                `}
              >
                <div className="flex items-start md:items-center gap-4 flex-1 text-right">
                  <div className="w-12 h-12 bg-white/5 border border-white/5 rounded-xl shrink-0 flex items-center justify-center text-[#FF7A00] font-bold font-mono">
                    {project.waveformSeed.substring(0, 4).toUpperCase()}
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-xs md:text-sm font-bold text-white group-hover:text-[#FF7A00] transition-colors leading-relaxed line-clamp-1">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-3 text-[11px] text-white/40 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {project.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-semibold text-white/55">
                        <Clock className="w-3 h-3 text-white/30" />
                        {project.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-white/5 pt-3 md:pt-0 shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-white/40 font-mono uppercase bg-white/5 px-2.5 py-1 rounded border border-white/5">
                      {project.language.toUpperCase()}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => handleDeleteProject(project.id, e)}
                      className="p-2 text-white/35 hover:text-red-500 rounded-xl hover:bg-red-500/5 transition-all cursor-pointer"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-white/30 group-hover:text-[#FF7A00] group-hover:translate-x-[-2px] transition-all cursor-pointer">
                      {isRtl ? '←' : '→'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};