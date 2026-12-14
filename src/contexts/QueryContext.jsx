import React, { createContext, useState, useContext } from 'react';
import { fetchUserData } from '../queries/UserQueries';

const QueryDataContext = createContext();

export const QueryDataProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUserData = async (token) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchUserData(token);
      setUserData(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const getUserBasicInfo = () => {
    if (!userData || !userData.user) return null;
    return {
      id: userData.user.id,
      login: userData.user.login,
      firstName: userData.user.public?.firstName,
      lastName: userData.user.public?.lastName,
      avatarUrl: userData.user.avatarUrl,
      campus: userData.user.campus,
      profile: userData.user.public?.profile,
      createdAt: userData.user.createdAt
    };
  };

  const getXpStats = () => {
    if (!userData || !userData.user) return null;
    return {
      totalXp: userData.user.transactions_aggregate?.aggregate?.sum?.amount || 0,
      transactions: userData.user.transactions || []
    };
  };

  const getAuditStats = () => {
    if (!userData || !userData.user) return null;
    return {
      auditRatio: userData.user.auditRatio,
      totalUp: userData.user.totalUp,
      totalDown: userData.user.totalDown,
      audits: userData.user.audits || [],
      totalAudits: userData.user.audits_aggregate?.aggregate?.count || 0,
      totalAuditGrade: userData.user.audits_aggregate?.aggregate?.sum?.grade || 0
    };
  };

  const getProgressStats = () => {
    if (!userData || !userData.user) return null;
    return {
      completedProjects: userData.user.progresses_aggregate?.aggregate?.count || 0,
      progresses: userData.user.progresses || []
    };
  };

  const getResults = () => {
    if (!userData || !userData.user) return null;
    return userData.user.results || [];
  };

  // Total XP per project and the projects grouped by type
  const getCalculatedStats = () => {
    if (!userData || !userData.user) return null;

    const xpByProject = {};
    const projectsByType = {};

    if (userData.user.transactions) {
      userData.user.transactions.forEach(tx => {
        const projectName = tx.object?.name || 'Unknown';
        if (!xpByProject[projectName]) {
          xpByProject[projectName] = 0;
        }
        xpByProject[projectName] += tx.amount;

        const projectType = tx.object?.type || 'Unknown';
        if (!projectsByType[projectType]) {
          projectsByType[projectType] = new Set();
        }
        projectsByType[projectType].add(projectName);
      });
    }

    Object.keys(projectsByType).forEach(type => {
      projectsByType[type] = Array.from(projectsByType[type]);
    });

    return { xpByProject, projectsByType };
  };

  const value = {
    userData,
    isLoading,
    error,
    loadUserData,
    getUserBasicInfo,
    getXpStats,
    getAuditStats,
    getProgressStats,
    getResults,
    getCalculatedStats,
    getRawData: () => userData
  };

  return (
    <QueryDataContext.Provider value={value}>
      {children}
    </QueryDataContext.Provider>
  );
};

export const useQueryData = () => {
  const context = useContext(QueryDataContext);
  if (context === undefined) {
    throw new Error('useQueryData must be used within a QueryDataProvider');
  }
  return context;
};
