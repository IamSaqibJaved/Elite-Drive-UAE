import React, { useEffect, useState } from 'react';

const Dashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    unread: 0,
    thisMonth: 0
  });

  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const res = await fetch('http://localhost:5000/api/contact/fetchdata', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setContacts(data);

      const now = new Date();
      const todayStr = now.toDateString();
      const thisMonth = now.getMonth();
      const thisYear = now.getFullYear();

      const todayCount = data.filter(c => new Date(c.created_at).toDateString() === todayStr).length;
      const thisMonthCount = data.filter(c => {
        const date = new Date(c.created_at);
        return date.getMonth() === thisMonth && date.getFullYear() === thisYear;
      }).length;

      setStats({
        total: data.length,
        today: todayCount,
        unread: data.filter(c => !c.is_read).length,
        thisMonth: thisMonthCount
      });

    } catch (error) {
      console.error('Error fetching contacts:', error);
      window.location.href = '/login';
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const csv = [
      ['Name', 'Email', 'Phone', 'Service', 'Message', 'Date'],
      ...contacts.map(c => [
        c.name,
        c.email,
        c.phone || '-',
        c.service || '-',
        c.message,
        new Date(c.created_at).toLocaleString()
      ])
    ]
      .map(row => row.map(field => `"${field}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <div className="loading-text">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title-section">
          <h2>Admin Dashboard</h2>
          <p className="dashboard-subtitle">Manage contact inquiries from Elite Drive UAE</p>
        </div>
        <div className="dashboard-actions">
          <button className="action-button secondary" onClick={logout}>🚪 Logout</button>
        </div>
      </div>

      {/* Stats */}
      <div className="dashboard-stats">
        <div className="stats-card">
          <div className="stats-number">{stats.total}</div>
          <div className="stats-label">Total Contacts</div>
        </div>
        <div className="stats-card">
          <div className="stats-number">{stats.today}</div>
          <div className="stats-label">Today's Inquiries</div>
        </div>
        <div className="stats-card">
          <div className="stats-number">{stats.thisMonth}</div>
          <div className="stats-label">This Month</div>
        </div>
      </div>

      {/* Table */}
      <div className="table-section">
        <div className="table-header">
          <h3 className="table-title">Recent Contact Messages</h3>
          <div className="table-actions">
            <button onClick={exportToCSV} className="action-button">📊 Export CSV</button>
            <button onClick={fetchContacts} className="action-button secondary">🔄 Refresh</button>
          </div>
        </div>

        {contacts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3 className="empty-state-title">No Contacts Yet</h3>
            <p className="empty-state-description">
              Customer contact inquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="contacts-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Service</th>
                  <th>Message</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact.id}>
                    <td><strong>{contact.name}</strong></td>
                    <td>
                      <a href={`mailto:${contact.email}`} style={{ color: '#000', textDecoration: 'None' }}>
                        {contact.email}
                      </a>
                    </td>
                    <td>
                      {contact.phone ? (
                        <a href={`tel:${contact.phone}`} style={{ color: '#000', textDecoration: 'None' }}>
                          {contact.phone}
                        </a>
                      ) : (
                        <span style={{ color: '#94a3b8' }}>-</span>
                      )}
                    </td>
                    <td>{contact.service || <span style={{ color: '#94a3b8' }}>-</span>}</td>
                    <td style={{
                      maxWidth: '200px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {contact.message}
                    </td>
                    <td>
                      <div style={{ fontSize: '0.9rem', color: '#64748b' }}>
                        {new Date(contact.created_at).toLocaleDateString()}
                        <br />
                        <span style={{ fontSize: '0.8rem' }}>
                          {new Date(contact.created_at).toLocaleTimeString()}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
