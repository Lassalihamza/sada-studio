import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export const ProjectDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    // Standardize routing: redirect details query directly to results page workspace
    navigate(`/dashboard/results/${id || 'ep-001'}`, { replace: true });
  }, [id, navigate]);

  return (
    <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center text-white font-mono text-xs">
      REDIRECTING TO SADA WORKSPACE RESULTS...
    </div>
  );
};
