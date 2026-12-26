import React, { useState, useEffect, useRef } from 'react';
import { UserRole } from '../types';
import {
  LogIn,
  GraduationCap,
  Users,
  BookOpen,
  ShieldCheck,
  Bell,
  Lock,
  Palette,
  ChevronDown,
  Award,
  Calculator,
  HelpCircle,
  Menu,
  X,
} from 'lucide-react';
import { applyTheme, getInitialTheme, ThemeMode, THEME_OPTIONS } from '../utils/theme';
import { PWAInstallButton } from './PWAInstallButton';
import { isSafeAvatarUrl, getInitials } from '../services/deviceAndPhotoService';

interface HeaderProps {
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  onOpenAuthModal: () => void;
  userSignedIn: boolean;
  userName: string;
  userRole?: 'student' | 'teacher' | 'parent';
  userAvatar?: string;
  isJambCandidate?: boolean;
  onSignOut?: () => void;
  unreadAnnouncementsCount?: number;
  onOpenAnnouncements?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  onSelectRole,
  userSignedIn,
  userName,
  userRole,
  userAvatar,
  isJambCandidate = false,
  onSignOut,
  unreadAnnouncementsCount = 0,
  onOpenAnnouncements,
}) => {
  const safeUserRole: 'student' | 'teacher' | 'parent' =
    userRole === 'teacher' || userRole === 'parent' ? userRole : 'student';
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [themePickerOpen, setThemePickerOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setPagesDropdownOpen(false);
        setThemePickerOpen(false);
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPagesDropdownOpen(false);
        setThemePickerOpen(false);
        setMenuOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelectTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    setThemePickerOpen(false);
  };

  const handleNavigate = (role: UserRole) => {
    onSelectRole(role);
    setPagesDropdownOpen(false);
    setThemePickerOpen(false);
    setMenuOpen(false);
    setMobileNavOpen(false);
  };

  const isDashboardActive =
    currentRole === 'student' || currentRole === 'teacher' || currentRole === 'parent';
  const isExploreActive = [
    'study_hub',
    'jamb_driller',
    'jss2_math',
    'cyber_security',
    'results',
    'cgpa',
    'support',
  ].includes(currentRole);

  const navLinkClass = (active: boolean) =>
    `relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
      active
        ? 'text-[#0B1D3A] dark:text-white after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-[18px] after:h-[2px] after:bg-[#2F6FE0]'
        : 'text-[#4C5A75] dark:text-slate-300 hover:text-[#0B1D3A] dark:hover:text-white'
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-[#D8DFEA] dark:border-slate-800 px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Clean Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate('hub')}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg cursor-pointer shrink-0"
        >
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#D8DFEA] dark:border-slate-700 bg-white p-0.5 shrink-0">
            <img
              src="/ilearnit-santa-emblem.jpg"
              alt="iLearnit-365"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <span className="font-sora font-extrabold text-lg text-[#0B1D3A] dark:text-slate-100 tracking-tight whitespace-nowrap shrink-0">
            iLearnit<span className="text-[#CC9A2E]">-365</span>
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleNavigate('hub')}
            className={navLinkClass(currentRole === 'hub')}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => handleNavigate(userSignedIn ? safeUserRole : 'student')}
            className={navLinkClass(isDashboardActive)}
          >
            Dashboard
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('free_preview')}
            className={navLinkClass(currentRole === 'free_preview')}
          >
            60s Preview
          </button>

          <button
            type="button"
            onClick={() => handleNavigate('cbt')}
            className={navLinkClass(currentRole === 'cbt')}
          >
            CBT Exams
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setPagesDropdownOpen((v) => !v);
                setThemePickerOpen(false);
                setMenuOpen(false);
              }}
              aria-expanded={pagesDropdownOpen}
              className={`${navLinkClass(isExploreActive)} inline-flex items-center gap-1`}
            >
              <span>Explore</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${pagesDropdownOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {pagesDropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[440px] bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-700 rounded-2xl shadow-xl p-4 z-50 grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#5B6A88] dark:text-slate-400">
                    Learning &amp; Exams
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('jss2_math')}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>JSS2 Math Studio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('study_hub')}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Study Hub &amp; Chat</span>
                  </button>
                  {(!userSignedIn || isJambCandidate) && (
                    <button
                      type="button"
                      onClick={() => handleNavigate('jamb_driller')}
                      className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>JAMB Test Driller</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleNavigate('cyber_security')}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                    <span>Cybersecurity Lab</span>
                  </button>
                </div>

                <div className="space-y-1 border-l border-[#ECF0F6] dark:border-slate-800 pl-4">
                  <div className="px-2.5 pb-1.5 text-[11px] font-semibold text-[#5B6A88] dark:text-slate-400">
                    Tools &amp; Portals
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('results')}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Transcripts &amp; Results</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('cgpa')}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>CGPA Calculator</span>
                  </button>
                  {(!userSignedIn || userRole === 'teacher') && (
                    <button
                      type="button"
                      onClick={() => handleNavigate('teacher')}
                      className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>Teacher Portal</span>
                    </button>
                  )}
                  {(!userSignedIn || userRole === 'parent') && (
                    <button
                      type="button"
                      onClick={() => handleNavigate('parent')}
                      className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                    >
                      <Users className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span>Parent Portal</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleNavigate('support')}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2.5 transition cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>Support Desk</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Compact Utility Controls + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <PWAInstallButton
              userSignedIn={userSignedIn}
              onRequireAuth={() => handleNavigate('register')}
              variant="header"
            />
          </div>

          <button
            id="header-announcements-bell-btn"
            type="button"
            onClick={onOpenAnnouncements || (() => handleNavigate(userSignedIn ? safeUserRole : 'student'))}
            aria-label="Announcements"
            title="Announcements"
            className="relative flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8DFEA] dark:border-slate-700 text-[#4C5A75] dark:text-slate-300 hover:text-[#0B1D3A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadAnnouncementsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center">
                {unreadAnnouncementsCount > 9 ? '9+' : unreadAnnouncementsCount}
              </span>
            )}
          </button>

          <div className="relative">
            <button
              id="theme-palette-dropdown-btn"
              type="button"
              onClick={() => {
                setThemePickerOpen((v) => !v);
                setPagesDropdownOpen(false);
                setMenuOpen(false);
              }}
              aria-label="Switch visual theme"
              aria-expanded={themePickerOpen}
              title="Visual Theme"
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8DFEA] dark:border-slate-700 text-[#4C5A75] dark:text-slate-300 hover:text-[#0B1D3A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Palette className="w-4 h-4" />
            </button>

            {themePickerOpen && (
              <div className="absolute right-0 top-full mt-2 w-60 bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-700 rounded-2xl shadow-xl p-2 z-50 space-y-1">
                <div className="px-3 py-1.5 text-[11px] font-semibold text-[#5B6A88] dark:text-slate-400 border-b border-[#ECF0F6] dark:border-slate-800">
                  Visual Theme
                </div>
                {THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectTheme(opt.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition cursor-pointer ${
                      theme === opt.id
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-semibold">{opt.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{opt.subtitle}</div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      {opt.previewColors.slice(0, 3).map((c, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 rounded-full border border-black/10"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {userSignedIn ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setPagesDropdownOpen(false);
                  setThemePickerOpen(false);
                }}
                className="flex items-center gap-2 border border-[#D8DFEA] dark:border-slate-700 hover:border-[#0B1D3A] dark:hover:border-blue-400 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0B1D3A] dark:text-slate-100 transition-colors cursor-pointer"
              >
                {isSafeAvatarUrl(userAvatar) ? (
                  <img
                    src={userAvatar}
                    alt={userName}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#0B1D3A] dark:bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                    {getInitials(userName)}
                  </div>
                )}
                <span className="max-w-[100px] truncate hidden sm:inline">
                  {userName || 'Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60 hidden sm:inline" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-900 border border-[#D8DFEA] dark:border-slate-700 rounded-2xl shadow-xl py-2 z-50 text-xs">
                  <div className="px-4 py-2.5 border-b border-[#ECF0F6] dark:border-slate-800 flex items-center gap-2.5">
                    {isSafeAvatarUrl(userAvatar) ? (
                      <img src={userAvatar} alt={userName} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                    ) : (
                      <div className="w-8 h-8 rounded-lg bg-[#0B1D3A] text-white flex items-center justify-center font-bold shrink-0">
                        {getInitials(userName)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white truncate">{userName || 'User'}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 capitalize">
                        {isJambCandidate ? 'JAMB Candidate' : safeUserRole}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate(safeUserRole)}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer font-semibold"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                    My Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('study_hub')}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    Study Hub &amp; Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('results')}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 cursor-pointer font-medium"
                  >
                    <Award className="w-3.5 h-3.5 text-amber-600" />
                    Transcripts &amp; Results
                  </button>
                  {onSignOut && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer border-t border-[#ECF0F6] dark:border-slate-800 mt-1"
                    >
                      Sign Out
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleNavigate('login')}
              className="bg-[#0B1D3A] dark:bg-blue-600 hover:bg-[#132C54] dark:hover:bg-blue-700 text-white font-sora font-semibold text-xs sm:text-sm px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-[#D8DFEA] dark:border-slate-700 text-[#0B1D3A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Organized Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden border-t border-[#ECF0F6] dark:border-slate-800 py-4 space-y-4 text-sm">
          <div className="space-y-1">
            <div className="px-2 text-[11px] font-semibold text-[#5B6A88] dark:text-slate-400">
              Main Menu
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleNavigate('hub')}
                className="px-3 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavigate(userSignedIn ? safeUserRole : 'student')}
                className="px-3 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('free_preview')}
                className="px-3 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                60s Preview
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('cbt')}
                className="px-3 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                CBT Exams
              </button>
            </div>
          </div>

          <div className="space-y-1 pt-2 border-t border-[#ECF0F6] dark:border-slate-800">
            <div className="px-2 text-[11px] font-semibold text-[#5B6A88] dark:text-slate-400">
              Learning &amp; Tools
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => handleNavigate('jss2_math')}
                className="px-3 py-2.5 rounded-lg border border-[#D8DFEA] dark:border-slate-700 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                JSS2 Math Studio
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('study_hub')}
                className="px-3 py-2.5 rounded-lg border border-[#D8DFEA] dark:border-slate-700 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                Study Hub &amp; Chat
              </button>
              {(!userSignedIn || isJambCandidate) && (
                <button
                  type="button"
                  onClick={() => handleNavigate('jamb_driller')}
                  className="px-3 py-2.5 rounded-lg border border-[#D8DFEA] dark:border-slate-700 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
                >
                  JAMB Test Driller
                </button>
              )}
              <button
                type="button"
                onClick={() => handleNavigate('results')}
                className="px-3 py-2.5 rounded-lg border border-[#D8DFEA] dark:border-slate-700 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                Transcripts
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('cgpa')}
                className="px-3 py-2.5 rounded-lg border border-[#D8DFEA] dark:border-slate-700 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                CGPA Calculator
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('support')}
                className="px-3 py-2.5 rounded-lg border border-[#D8DFEA] dark:border-slate-700 font-semibold text-left text-[#0B1D3A] dark:text-slate-100 cursor-pointer"
              >
                Support Desk
              </button>
            </div>
          </div>

          <div className="sm:hidden pt-1">
            <PWAInstallButton
              userSignedIn={userSignedIn}
              onRequireAuth={() => handleNavigate('register')}
              variant="header"
            />
          </div>
        </div>
      )}
    </header>
  );
};
