import React from 'react';

const StatusBadge = ({ status, type }) => {
  const getClassName = () => {
    if (type === 'phase') {
      const map = {
        'Planning': 'badge badge-planning',
        'Design': 'badge badge-design',
        'Development': 'badge badge-development',
        'Testing': 'badge badge-testing',
        'Completed': 'badge badge-completed'
      };
      return map[status] || 'badge';
    }
    if (type === 'approval') {
      const map = {
        'Pending': 'badge badge-pending',
        'Approved': 'badge badge-approved',
        'Rejected': 'badge badge-rejected',
        'Needs Revision': 'badge badge-needs-revision'
      };
      return map[status] || 'badge';
    }
    return 'badge';
  };

  return <span className={getClassName()}>{status}</span>;
};

export default StatusBadge;