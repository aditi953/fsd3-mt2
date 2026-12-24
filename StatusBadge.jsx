import React from 'react';

const STATUS_CLASS_MAP = {
  Pending: 'status-badge status-pending',
  'In Progress': 'status-badge status-progress',
  Resolved: 'status-badge status-resolved',
};

function StatusBadge({ status }) {
  const badgeClass = STATUS_CLASS_MAP[status] || 'status-badge status-pending';

  return (
    <span className={badgeClass}>
      <span className="status-dot" aria-hidden="true" />
      {status || 'Pending'}
    </span>
  );
}

export default StatusBadge;
