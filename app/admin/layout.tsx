// write code for the layout of the dashboard page here. This will be used to wrap the content of the dashboard page and can include things like a sidebar, header, or footer.
import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: '200px', background: '#f0f0f0', padding: '1rem' }}>
        <h2>Dashboard</h2>
        <nav>
          <ul>
            <li><a href="/admin/dashboard">Home</a></li>
            <li><a href="/admin/dashboard/postfeed">Posts Feed</a></li>
            <li><a href="/admin/dashboard/weather">Weather</a></li>
          </ul>
        </nav>
      </aside>
      <main style={{ flex: 1, padding: '1rem' }}>
        {children}
      </main>
    </div>
  );
}