import { NavLink } from 'react-router-dom';
import { Home, Monitor, Mouse, User } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, label: 'Asosiy' },
  { to: '/computers', icon: Monitor, label: 'Kompyuterlar' },
  { to: '/accessories', icon: Mouse, label: 'Aksessuarlar' },
  { to: '/profile', icon: User, label: 'Profil' },
];

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-sm border-t border-border">
      <nav className="flex justify-around items-center h-14 max-w-lg mx-auto">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/' ? true : to !== '/profile'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                isActive ? 'text-accent' : 'text-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span className={`text-[10px] ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </footer>
  );
}
