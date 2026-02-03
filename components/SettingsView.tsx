
import React, { useState } from 'react';
import {
    User, Bell, Shield, Globe, Moon, Sun, Save,
    Mail, Lock, Eye, EyeOff, Smartphone, MapPin,
    Download, Upload, Trash2, Check
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const SettingsView: React.FC = () => {
    const { darkMode, toggleDarkMode } = useTheme();
    const [activeTab, setActiveTab] = useState('profile');
    const [showPassword, setShowPassword] = useState(false);
    const [saved, setSaved] = useState(false);

    // Settings state
    const [settings, setSettings] = useState({
        // Profile
        name: 'Admin User',
        email: 'admin@kisaancredit.com',
        phone: '+91 98765 43210',
        location: 'Mumbai, Maharashtra',

        // Notifications
        emailNotifications: true,
        smsNotifications: false,
        pushNotifications: true,
        weeklyReports: true,

        // Appearance
        compactView: false,

        // Security
        twoFactorAuth: false,
        sessionTimeout: '30',

        // Data
        autoBackup: true,
        dataRetention: '90',
    });

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleToggle = (key: string) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
    };

    const handleChange = (key: string, value: string) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'appearance', label: 'Appearance', icon: Globe },
        { id: 'data', label: 'Data & Privacy', icon: Download },
    ];

    return (
        <div className="space-y-8 py-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Settings</h2>
                    <p className="text-slate-400 text-sm mt-2">Manage your account preferences and system configuration</p>
                </div>

                <button
                    onClick={handleSave}
                    className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 ${saved
                            ? 'bg-emerald-500 text-white'
                            : 'bg-emerald-500 hover:bg-emerald-600 text-white hover:shadow-lg hover:shadow-emerald-500/30'
                        }`}
                >
                    {saved ? (
                        <>
                            <Check size={18} />
                            Saved!
                        </>
                    ) : (
                        <>
                            <Save size={18} />
                            Save Changes
                        </>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Sidebar Tabs */}
                <div className="col-span-3 space-y-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all duration-200 ${activeTab === tab.id
                                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                    : 'text-slate-600 hover:bg-slate-50'
                                }`}
                        >
                            <tab.icon size={20} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="col-span-9 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">

                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Profile Information</h3>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        value={settings.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            type="email"
                                            value={settings.email}
                                            onChange={(e) => handleChange('email', e.target.value)}
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            type="tel"
                                            value={settings.phone}
                                            onChange={(e) => handleChange('phone', e.target.value)}
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                        <input
                                            type="text"
                                            value={settings.location}
                                            onChange={(e) => handleChange('location', e.target.value)}
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-200">
                                <h4 className="text-lg font-bold text-slate-900 mb-4">Change Password</h4>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">New Password</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Enter new password"
                                                className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                            />
                                            <button
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm Password</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Confirm new password"
                                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Notification Preferences</h3>

                            <div className="space-y-4">
                                {[
                                    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email' },
                                    { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Get text message alerts' },
                                    { key: 'pushNotifications', label: 'Push Notifications', desc: 'Browser push notifications' },
                                    { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Receive weekly summary reports' },
                                ].map(item => (
                                    <div key={item.key} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                        <div>
                                            <p className="font-semibold text-slate-900">{item.label}</p>
                                            <p className="text-sm text-slate-500">{item.desc}</p>
                                        </div>
                                        <button
                                            onClick={() => handleToggle(item.key)}
                                            className={`relative w-14 h-8 rounded-full transition-all duration-300 ${settings[item.key as keyof typeof settings]
                                                    ? 'bg-emerald-500'
                                                    : 'bg-slate-300'
                                                }`}
                                        >
                                            <div
                                                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${settings[item.key as keyof typeof settings]
                                                        ? 'left-7'
                                                        : 'left-1'
                                                    }`}
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Security Settings</h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div>
                                        <p className="font-semibold text-slate-900">Two-Factor Authentication</p>
                                        <p className="text-sm text-slate-500">Add an extra layer of security</p>
                                    </div>
                                    <button
                                        onClick={() => handleToggle('twoFactorAuth')}
                                        className={`relative w-14 h-8 rounded-full transition-all duration-300 ${settings.twoFactorAuth ? 'bg-emerald-500' : 'bg-slate-300'
                                            }`}
                                    >
                                        <div
                                            className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${settings.twoFactorAuth ? 'left-7' : 'left-1'
                                                }`}
                                        />
                                    </button>
                                </div>

                                <div className="p-4 bg-slate-50 rounded-xl">
                                    <label className="block font-semibold text-slate-900 mb-2">Session Timeout</label>
                                    <select
                                        value={settings.sessionTimeout}
                                        onChange={(e) => handleChange('sessionTimeout', e.target.value)}
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                    >
                                        <option value="15">15 minutes</option>
                                        <option value="30">30 minutes</option>
                                        <option value="60">1 hour</option>
                                        <option value="120">2 hours</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Appearance Tab */}
                    {activeTab === 'appearance' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Appearance Settings</h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        {darkMode ? <Moon size={20} /> : <Sun size={20} />}
                                        <div>
                                            <p className="font-semibold text-slate-900">Dark Mode</p>
                                            <p className="text-sm text-slate-500">Switch to dark theme</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={toggleDarkMode}
                                        className={`relative w-14 h-8 rounded-full transition-all duration-300 ${darkMode ? 'bg-emerald-500' : 'bg-slate-300'
                                            }`}
                                    >
                                        <div
                                            className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${darkMode ? 'left-7' : 'left-1'
                                                }`}
                                        />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div>
                                        <p className="font-semibold text-slate-900">Compact View</p>
                                        <p className="text-sm text-slate-500">Reduce spacing for more content</p>
                                    </div>
                                    <button
                                        onClick={() => handleToggle('compactView')}
                                        className={`relative w-14 h-8 rounded-full transition-all duration-300 ${settings.compactView ? 'bg-emerald-500' : 'bg-slate-300'
                                            }`}
                                    >
                                        <div
                                            className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${settings.compactView ? 'left-7' : 'left-1'
                                                }`}
                                        />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Data & Privacy Tab */}
                    {activeTab === 'data' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">Data & Privacy</h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                    <div>
                                        <p className="font-semibold text-slate-900">Automatic Backup</p>
                                        <p className="text-sm text-slate-500">Daily backup of your data</p>
                                    </div>
                                    <button
                                        onClick={() => handleToggle('autoBackup')}
                                        className={`relative w-14 h-8 rounded-full transition-all duration-300 ${settings.autoBackup ? 'bg-emerald-500' : 'bg-slate-300'
                                            }`}
                                    >
                                        <div
                                            className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${settings.autoBackup ? 'left-7' : 'left-1'
                                                }`}
                                        />
                                    </button>
                                </div>

                                <div className="p-4 bg-slate-50 rounded-xl">
                                    <label className="block font-semibold text-slate-900 mb-2">Data Retention Period</label>
                                    <select
                                        value={settings.dataRetention}
                                        onChange={(e) => handleChange('dataRetention', e.target.value)}
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                    >
                                        <option value="30">30 days</option>
                                        <option value="90">90 days</option>
                                        <option value="180">180 days</option>
                                        <option value="365">1 year</option>
                                    </select>
                                </div>

                                <div className="grid grid-cols-3 gap-4 pt-4">
                                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all font-semibold">
                                        <Download size={18} />
                                        Export Data
                                    </button>
                                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-all font-semibold">
                                        <Upload size={18} />
                                        Import Data
                                    </button>
                                    <button className="flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-all font-semibold">
                                        <Trash2 size={18} />
                                        Clear Cache
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default SettingsView;
