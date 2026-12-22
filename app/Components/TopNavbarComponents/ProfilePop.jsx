"use client";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Settings,
  Moon,
  Sun,
  ChevronRight,
  Shield,
  HelpCircle,
  Github,
  LogOut,
  Loader2,
} from "lucide-react";
import { useTheme } from "../../providers/ThemeContext";
import PreferencesPopUp from "./PreferencesPopUp";
import ComingSoonPopup from "./ComingSoonPopup";

function GoogleIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function ProfilePop({
  user = null,
  authLoading = false,
  authError = "",
  onGoogleLogin,
  onLogout,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [isComingSoonPopupOpen, setIsComingSoonPopupOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const popupRef = useRef(null);
  const buttonRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const isDark = theme === "dark";

  useEffect(() => {
    setAvatarError(false);
  }, [user?.photoURL]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavigation = (item) => {
    if (item.href) {
      if (item.external) {
        window.open(item.href, "_blank");
      } else {
        router.push(item.href);
      }
    } else if (item.action) {
      item.action();
    }
    setIsOpen(false);
  };

  const handleLoginClick = async () => {
    if (onGoogleLogin) {
      await onGoogleLogin();
    }
  };

  const handleLogoutClick = async () => {
    if (onLogout) {
      await onLogout();
    }
    setIsOpen(false);
  };

  const handleComingSoonPopupClose = () => {
    setIsComingSoonPopupOpen((prev) => !prev);
  };

  const hasAvatar = Boolean(user?.photoURL && !avatarError);
  const displayName = user?.displayName || "Pengguna ZonaManga";

  const menuItems = [
    {
      icon: Settings,
      label: "Preferences",
      action: () => setShowPreferences(true),
    },
    {
      icon: Shield,
      label: "Privacy & Security",
      action: () => handleComingSoonPopupClose(),
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      action: () => handleComingSoonPopupClose(),
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/zemozx404/AI_Manga_Reader",
      external: true,
    },
  ];

  return (
    <div className="relative inline-block shrink-0">
      {/* Profile Button */}
      <button
        suppressHydrationWarning
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center border justify-center rounded-full shadow-lg hover:shadow-xl backdrop-blur-sm transition-all duration-150 ${
          user ? "gap-2 p-1 sm:pr-3" : "p-2"
        } ${
          isDark
            ? "border-purple-500/30 bg-slate-900/80 hover:bg-slate-900"
            : "border-purple-300/50 bg-white/80 hover:bg-gray-50/80"
        }`}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={user ? `Menu profil ${displayName}` : "Menu profil ZonaManga"}
      >
        {hasAvatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.photoURL}
            alt={displayName}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="w-8 h-8 rounded-full object-cover border border-purple-500/40"
          />
        ) : (
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              user ? (isDark ? "bg-purple-900/60" : "bg-purple-100") : ""
            }`}
          >
            <User
              size={user ? 18 : 22}
              className={`transition-colors duration-0 ${
                user
                  ? isDark
                    ? "text-purple-300"
                    : "text-purple-700"
                  : isDark
                  ? "text-gray-400"
                  : "text-gray-600"
              }`}
            />
          </div>
        )}
        {user && (
          <span
            className={`hidden sm:inline max-w-[120px] truncate text-sm font-medium ${
              isDark ? "text-slate-100" : "text-gray-900"
            }`}
          >
            {displayName}
          </span>
        )}
      </button>

      {/* Popup Menu */}
      {isOpen && (
        <div
          ref={popupRef}
          className={`absolute right-0 mt-3 w-80 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-md border ${
            isDark
              ? "bg-black/95 border-slate-700/50"
              : "bg-gray-100/95 border-gray-500/30"
          }`}
          role="menu"
          aria-label="ZonaManga profile menu"
        >
          {/* Header */}
          <div
            className={`px-6 py-5 border-b ${
              isDark
                ? "border-slate-700/50 bg-slate-800/30"
                : "border-gray-500/15 bg-gray-50/30"
            }`}
          >
            <div className="flex items-center space-x-4">
              <div
                className={`w-14 h-14 shrink-0 rounded-full overflow-hidden flex items-center justify-center border-2 ${
                  isDark
                    ? "bg-slate-900 border-purple-500/20"
                    : "bg-gray-100 border-purple-300/40"
                }`}
              >
                {hasAvatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.photoURL}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User
                    size={28}
                    className={isDark ? "text-purple-400" : "text-purple-600"}
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3
                  className={`font-semibold text-base truncate ${
                    isDark ? "text-slate-200" : "text-gray-900"
                  }`}
                >
                  {user ? displayName : "Guest Reader"}
                </h3>
                <p
                  className={`text-xs truncate ${
                    isDark ? "text-slate-400" : "text-gray-600"
                  }`}
                >
                  {user ? user.email : "ZonaManga Member"}
                </p>
              </div>
            </div>

            {/* Auth Action Button */}
            <div className="mt-4">
              {user ? (
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  disabled={authLoading}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 disabled:opacity-60 ${
                    isDark
                      ? "bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30"
                      : "bg-red-50 hover:bg-red-100 text-red-700 border border-red-200"
                  }`}
                  role="menuitem"
                >
                  {authLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <LogOut size={16} />
                  )}
                  <span>Logout</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLoginClick}
                  disabled={authLoading}
                  className={`w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 disabled:opacity-60 shadow-sm ${
                    isDark
                      ? "bg-white hover:bg-gray-100 text-gray-900"
                      : "bg-white hover:bg-gray-50 text-gray-900 border border-gray-300"
                  }`}
                  role="menuitem"
                >
                  {authLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <GoogleIcon className="w-4 h-4 shrink-0" />
                  )}
                  <span>Login dengan Google</span>
                </button>
              )}
              {authError && (
                <p className="mt-2 text-xs text-red-400 text-center">
                  {authError}
                </p>
              )}
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleNavigation(item)}
                className={`w-full flex px-6 py-3 items-center justify-between transition-colors duration-150 group ${
                  isDark
                    ? "hover:bg-slate-800/50 text-slate-300"
                    : "hover:bg-gray-200/50 text-gray-700"
                }`}
                role="menuitem"
              >
                <div className="flex items-center space-x-4">
                  <item.icon
                    size={20}
                    className={`transition-colors group-hover:text-purple-400 ${
                      isDark ? "text-slate-400" : "text-gray-500"
                    }`}
                  />
                  <span
                    className={`transition-colors group-hover:text-purple-400 ${
                      isDark ? "text-slate-300" : "text-gray-700"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <ChevronRight
                  size={16}
                  className={`transition-colors group-hover:text-purple-400 ${
                    isDark ? "text-slate-500" : "text-gray-400"
                  }`}
                />
              </button>
            ))}

            {/* Theme Toggle */}
            <div
              className={`border-t mt-2 pt-2 ${
                isDark ? "border-slate-700/50" : "border-gray-500/15"
              }`}
            >
              <button
                type="button"
                onClick={toggleTheme}
                className={`w-full px-6 py-3 flex items-center justify-between transition-colors duration-150 group ${
                  isDark
                    ? "hover:bg-slate-800/50"
                    : "hover:bg-gray-200/50"
                }`}
                role="menuitem"
              >
                <div className="flex items-center space-x-4">
                  {isDark ? (
                    <Moon
                      size={20}
                      className="text-slate-400 group-hover:text-purple-400 transition-colors"
                    />
                  ) : (
                    <Sun
                      size={20}
                      className="text-gray-500 group-hover:text-purple-400 transition-colors"
                    />
                  )}
                  <span
                    className={`transition-colors group-hover:text-purple-400 ${
                      isDark ? "text-slate-300" : "text-gray-700"
                    }`}
                  >
                    {isDark ? "Dark Mode" : "Light Mode"}
                  </span>
                </div>
                <div
                  className={`w-12 h-6 rounded-full transition-colors duration-200 relative ${
                    isDark ? "bg-purple-600" : "bg-gray-400"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform duration-200 ${
                      isDark ? "translate-x-6" : "translate-x-0.5"
                    }`}
                  />
                </div>
              </button>
            </div>

            {/* Brand Footer */}
            <div
              className={`px-6 pt-2 pb-1 text-center text-[11px] font-medium ${
                isDark ? "text-slate-500" : "text-gray-500"
              }`}
            >
              © ZonaManga {new Date().getFullYear()}
            </div>

            {isComingSoonPopupOpen && (
              <ComingSoonPopup
                handleComingSoonPopupClose={handleComingSoonPopupClose}
              />
            )}
          </div>
        </div>
      )}

      {/* Preferences Modal */}
      <PreferencesPopUp
        isDark={isDark}
        isOpen={showPreferences}
        onClose={() => setShowPreferences(false)}
      />
    </div>
  );
}

export default ProfilePop;