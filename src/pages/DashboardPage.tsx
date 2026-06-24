import React from 'react';
import { useProjects } from '../hooks/useProjects';
import { HeroUploadSection } from '../components/dashboard/HeroUploadSection';
import { QuickActionsGrid } from '../components/dashboard/QuickActionsGrid';
import { EmptyDashboard } from '../components/dashboard/EmptyDashboard';
import { RecentProjectsSection } from '../components/dashboard/RecentProjectsSection';

const DashboardSkeleton: React.FC = () => {
  return (
    <div className="dashboard-page space-y-7" id="dashboard-skeleton">
      {/* Hero skeleton */}
      <div className="skeleton skeleton-hero" />
      
      {/* Quick action grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="skeleton skeleton-action-card" />
        <div className="skeleton skeleton-action-card" />
        <div className="skeleton skeleton-action-card" />
        <div className="skeleton skeleton-action-card" />
      </div>

      {/* Row title and card tracks skeleton */}
      <div className="space-y-4">
        <div className="skeleton skeleton-title" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="skeleton h-48 rounded-[20px]" />
          <div className="skeleton h-48 rounded-[20px]" />
          <div className="skeleton h-48 rounded-[20px]" />
        </div>
      </div>
    </div>
  );
};

export const DashboardPage: React.FC = () => {
  const { projects, loading } = useProjects();
  const hasProjects = projects.length > 0;

  if (loading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="dashboard-page" id="dashboard-main-page">
      {/* 1. Main visual context banner and file picker */}
      <HeroUploadSection />

      {/* 2. Interactive grid actions */}
      <QuickActionsGrid />

      {/* 3. Conditional content depends on recorded tracks existence */}
      {hasProjects ? (
        <RecentProjectsSection projects={projects} />
      ) : (
        <EmptyDashboard />
      )}
    </div>
  );
};

export default DashboardPage;
