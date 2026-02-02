import React from 'react';

const StatusBadge = ({ status, type }) => {
  // type can be 'phase' or 'approval'
  
  const getClassName = () => {
    if (type === 'phase') {
      const phaseColors = {
        'Design': 'badge-design',
        'Development': 'badge-development',
        'Testing': 'badge-testing',
        'Completed': 'badge-completed'
      };
      return `badge ${phaseColors[status] || 'badge-default'}`;
    }
    
    if (type === 'approval') {
      const approvalColors = {
        'Pending': 'badge-pending',
        'Approved': 'badge-approved',
        'Rejected': 'badge-rejected'
      };
      return `badge ${approvalColors[status] || 'badge-default'}`;
    }
    
    return 'badge badge-default';
  };

  return (
    <span className={getClassName()}>
      {status}
    </span>
  );
};

export default StatusBadge;