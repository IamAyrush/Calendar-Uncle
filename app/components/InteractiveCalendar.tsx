'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Moon, Sun, Trash2, X } from 'lucide-react';
import {
  getJanuarySVG,
  getFebruarySVG,
  getMarchSVG,
  getAprilSVG,
  getMaySVG,
  getJuneSVG,
  getJulySVG,
  getAugustSVG,
  getSeptemberSVG,
  getOctoberSVG,
  getNovemberSVG,
  getDecemberSVG,
} from '@/app/utils/calendarSVGs';

export default function InteractiveCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [hoveredDayHeader, setHoveredDayHeader] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');
  const [rangeMode, setRangeMode] = useState(false);
  const [rangeStart, setRangeStart] = useState<Date | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(null);
  const [rangeNotes, setRangeNotes] = useState<string>('');
  const [editingRangeId, setEditingRangeId] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');

  interface SavedNote {
    date: string;
    content: string;
    dateObj: Date;
  }
  interface SavedRange {
    id: number;
    startDate: string;
    endDate: string;
    content: string;
  }
  const [savedNotes, setSavedNotes] = useState<SavedNote[]>([]);
  const [savedRanges, setSavedRanges] = useState<SavedRange[]>([]);

  // Load notes and ranges from localStorage on component mount
  useEffect(() => {
    setIsClient(true);
    const storedNotes = localStorage.getItem('calendarNotes');
    if (storedNotes) {
      try {
        const parsed = JSON.parse(storedNotes);
        setSavedNotes(parsed);
      } catch (e) {
        console.error('Failed to parse stored notes:', e);
      }
    }
    const storedRanges = localStorage.getItem('calendarRanges');
    if (storedRanges) {
      try {
        const parsed = JSON.parse(storedRanges);
        setSavedRanges(parsed);
      } catch (e) {
        console.error('Failed to parse stored ranges:', e);
      }
    }
  }, []);

  // Save notes and ranges to localStorage whenever they change
  useEffect(() => {
    if (isClient) {
      localStorage.setItem('calendarNotes', JSON.stringify(savedNotes));
      localStorage.setItem('calendarRanges', JSON.stringify(savedRanges));
    }
  }, [savedNotes, savedRanges, isClient]);

  // Update current time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}:${seconds}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    
    if (rangeMode) {
      // Range selection logic
      if (!rangeStart) {
        setRangeStart(clickedDate);
        setRangeEnd(null);
      } else if (!rangeEnd) {
        let start = rangeStart;
        let end = clickedDate;
        if (end < start) {
          [start, end] = [end, start];
          setRangeStart(start);
        }
        setRangeEnd(end);
      } else {
        // Reset and start new range
        setRangeStart(clickedDate);
        setRangeEnd(null);
        setRangeNotes('');
        setEditingRangeId(null);
      }
    } else {
      // Single date selection logic
      setSelectedDate(clickedDate);
      const existingNote = getNotesForDate(clickedDate);
      setNotes(existingNote);
    }
  };

  const isDateInRange = (day: number): boolean => {
    if (!rangeStart || !rangeEnd) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date >= rangeStart && date <= rangeEnd;
  };

  const isRangeStart = (day: number): boolean => {
    if (!rangeStart) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.toDateString() === rangeStart.toDateString();
  };

  const isRangeEnd = (day: number): boolean => {
    if (!rangeEnd) return false;
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.toDateString() === rangeEnd.toDateString();
  };

  const handleSaveRange = () => {
    if (!rangeStart || !rangeEnd) return;
    
    const newRange: SavedRange = {
      id: editingRangeId ?? Date.now(),
      startDate: rangeStart.toDateString(),
      endDate: rangeEnd.toDateString(),
      content: rangeNotes
    };
    
    if (editingRangeId !== null) {
      setSavedRanges(savedRanges.map(r => r.id === editingRangeId ? newRange : r));
      setEditingRangeId(null);
    } else {
      setSavedRanges([...savedRanges, newRange]);
    }
    
    setRangeStart(null);
    setRangeEnd(null);
    setRangeNotes('');
  };

  const handleDeleteRange = (id: number) => {
    setSavedRanges(savedRanges.filter(r => r.id !== id));
    if (editingRangeId === id) {
      setEditingRangeId(null);
      setRangeStart(null);
      setRangeEnd(null);
      setRangeNotes('');
    }
  };

  const handleEditRange = (range: SavedRange) => {
    setRangeStart(new Date(range.startDate));
    setRangeEnd(new Date(range.endDate));
    setRangeNotes(range.content);
    setEditingRangeId(range.id);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long' }).toUpperCase();
  const year = currentDate.getFullYear();

  // Mood emoji spectrum for day headers
  const moodEmojis = ['😴', '😫', '🙂', '😊', '😋', '🥳', '🥴'];
  const dayColors = [
    'bg-blue-50 hover:bg-blue-100 border-blue-300 text-blue-700',      // SUN - blue
    'bg-red-50 hover:bg-red-100 border-red-300 text-red-700',          // MON - red
    'bg-orange-50 hover:bg-orange-100 border-orange-300 text-orange-700', // TUE - orange
    'bg-yellow-50 hover:bg-yellow-100 border-yellow-300 text-yellow-700', // WED - yellow
    'bg-green-50 hover:bg-green-100 border-green-300 text-green-700',  // THU - green
    'bg-cyan-50 hover:bg-cyan-100 border-cyan-300 text-cyan-700',      // FRI - cyan
    'bg-purple-50 hover:bg-purple-100 border-purple-300 text-purple-700' // SAT - purple
  ];
  const darkDayColors = [
    'bg-blue-900/30 hover:bg-blue-900/50 border-blue-700 text-blue-200',      // SUN
    'bg-red-900/30 hover:bg-red-900/50 border-red-700 text-red-200',          // MON
    'bg-orange-900/30 hover:bg-orange-900/50 border-orange-700 text-orange-200', // TUE
    'bg-yellow-900/30 hover:bg-yellow-900/50 border-yellow-700 text-yellow-200', // WED
    'bg-green-900/30 hover:bg-green-900/50 border-green-700 text-green-200',  // THU
    'bg-cyan-900/30 hover:bg-cyan-900/50 border-cyan-700 text-cyan-200',      // FRI
    'bg-purple-900/30 hover:bg-purple-900/50 border-purple-700 text-purple-200' // SAT
  ];

  const isDateSelected = (day: number): boolean => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === currentDate.getMonth() &&
      selectedDate.getFullYear() === currentDate.getFullYear()
    );
  };

  const handleSubmitNote = () => {
    if (!selectedDate || !notes.trim()) return;

    const dateKey = selectedDate.toDateString();
    
    // Check if a note already exists for this date
    const existingNoteIndex = savedNotes.findIndex(n => n.date === dateKey);
    
    if (existingNoteIndex !== -1) {
      // Update existing note
      const updatedNotes = [...savedNotes];
      updatedNotes[existingNoteIndex].content = notes;
      setSavedNotes(updatedNotes);
    } else {
      // Add new note
      setSavedNotes([...savedNotes, { date: dateKey, content: notes, dateObj: selectedDate }]);
    }
    
    setNotes('');
  };

  const getNotesForDate = (date: Date | null): string => {
    if (!date) return '';
    const dateKey = date.toDateString();
    const found = savedNotes.find(n => n.date === dateKey);
    return found ? found.content : '';
  };

  const hasNoteForDate = (day: number): boolean => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateKey = date.toDateString();
    return savedNotes.some(n => n.date === dateKey);
  };

  const getNotePreview = (day: number): string => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    const dateKey = date.toDateString();
    const found = savedNotes.find(n => n.date === dateKey);
    return found ? found.content : '';
  };

  const month = currentDate.getMonth();

  // Gen Z Style Quotes of the Day
  const quotes = [
    "No cap, you're doing amazing 🔥",
    "Mera Baccha h Tu, Chill kar 😎",
    "Life can be 6 7,but you? Always 8😋",
    "This is your villain era, stay calculated 💪",
    "Be the main character energy, periodt ✨",
    "It's giving excellence, not broke 💎",
    "Vibe check: PASSED ✅",
    "You are so valid, not the imposter syndrome 🙅",
    "Slay or be slayed upon, choose wisely 👑",
    "Living rent free in everyone's head 🧠",
    "That's the tea, bestie ☕",
    "You're unproblematic and we stan 💯",
    "Go off king/queen, we're listening 👂",
    "It's the mental health for me 🌱",
    "Catch me being iconic today 🎬",
    "Plot twist: YOU'RE the chosen one 🎯",
    "Flex responsibly, flex with purpose 💪",
    "This energy? Immaculate ✨",
    "Dead serious, keep the W streak alive 🏆",
    "You're giving what needs to be given 💅",
    "That's on periodt, full stop 🛑",
    "Manifest that success like your life depends on it 🌟"
  ];

  const handleGetQuote = () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
    setShowQuote(true);
  };

  const renderMonthImage = () => {
    // Map of month index to SVG generator functions
    const monthSVGs = [
      getJanuarySVG,
      getFebruarySVG,
      getMarchSVG,
      getAprilSVG,
      getMaySVG,
      getJuneSVG,
      getJulySVG,
      getAugustSVG,
      getSeptemberSVG,
      getOctoberSVG,
      getNovemberSVG,
      getDecemberSVG,
    ];

    const svgGenerator = monthSVGs[month];
    // March doesn't have currentTime parameter, all others do
    if (month === 2) {
      return (svgGenerator as typeof getMarchSVG)(monthName, year, currentTime);
    }
    return (svgGenerator as typeof getJanuarySVG)(monthName, year, currentTime);
  };


  return (
    <>
      <style>{`
        @keyframes slideInStaggered {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-staggered {
          animation: slideInStaggered 0.5s ease-out forwards;
        }
        .shimmer-effect {
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.3s ease-out;
        }
        .glow-button:hover {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.6), inset 0 0 20px rgba(59, 130, 246, 0.1) !important;
        }
      `}</style>
      <div className={`min-h-screen flex items-center justify-center p-4 py-8 transition-colors duration-300 ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-900'}`}>
      <div className="w-full max-w-md">
        {/* Calendar Card */}
        <div className={`rounded-lg shadow-2xl overflow-hidden transition-colors duration-300 ${theme === 'light' ? 'bg-white' : 'bg-gray-800'}`}>
          {/* Top Image Section */}
          <div className="relative h-60 bg-linear-to-br from-blue-400 via-blue-500 to-teal-500 overflow-hidden">
            {/* Month-specific Background SVG */}
            {renderMonthImage()}

            {/* QOTD Button - Top Left */}
            <button
              onClick={handleGetQuote}
              className="absolute left-2 top-2 bg-linear-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 backdrop-blur-md text-white font-bold px-3 py-1.5 rounded-full transition-all shadow-lg border border-white/50 hover:border-white/80 hover:scale-105 text-xs"
              aria-label="Quote of the Day"
              title="Get inspired!"
            >
              ✨ QOTD
            </button>

            {/* Navigation Buttons - Positioned at Middle */}
            <button
              onClick={handlePrevMonth}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-900/40 hover:bg-gray-900/60 backdrop-blur-md text-white p-3 rounded-full transition-all shadow-2xl border border-white/40 hover:border-white/70 hover:scale-110 hover:shadow-xl"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNextMonth}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-900/40 hover:bg-gray-900/60 backdrop-blur-md text-white p-3 rounded-full transition-all shadow-2xl border border-white/40 hover:border-white/70 hover:scale-110 hover:shadow-xl"
              aria-label="Next month"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Right side control buttons */}
            <div className="absolute right-2 top-2 flex gap-2 items-center">
              {/* Dark Mode Toggle - Premium Animated Button */}
              <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className={`relative w-14 h-8 rounded-full transition-all duration-500 shadow-lg border-2 flex items-center px-1 ${
                  theme === 'light'
                    ? 'bg-linear-to-r from-yellow-400 to-yellow-500 border-yellow-300 hover:border-yellow-200'
                    : 'bg-linear-to-r from-blue-500 to-indigo-600 border-indigo-400 hover:border-white'
                } backdrop-blur-md hover:shadow-xl hover:scale-110`}
                aria-label="Toggle dark mode"
                title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              >
                <div className={`absolute w-6 h-6 rounded-full bg-white shadow-md transition-all duration-500 flex items-center justify-center ${theme === 'light' ? 'left-1' : 'left-7'}`}>
                  {theme === 'light' ? (
                    <Moon className="w-4 h-4 text-yellow-500" />
                  ) : (
                    <Sun className="w-4 h-4 text-indigo-600" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Calendar Content */}
          <div className={`p-6 transition-colors duration-300 ${theme === 'light' ? '' : 'text-white'}`}>
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day, idx) => (
                <div
                  key={day}
                  onMouseEnter={() => setHoveredDayHeader(idx)}
                  onMouseLeave={() => setHoveredDayHeader(null)}
                  className={`text-center font-bold text-xs py-3 px-2 rounded-lg transition-all duration-300 cursor-pointer border-2 relative ${
                    theme === 'light' ? dayColors[idx] : darkDayColors[idx]
                  }`}
                >
                  {day}
                  
                  {/* Emoji Card Popup on Hover */}
                  {hoveredDayHeader === idx && (
                    <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in">
                      <div className={`${
                        theme === 'light' 
                          ? 'bg-white border-2 border-gray-200 shadow-lg' 
                          : 'bg-gray-800 border-2 border-gray-600 shadow-xl'
                      } rounded-2xl px-4 py-3 flex flex-col items-center gap-1 min-w-max backdrop-blur-sm`}>
                        <span className="text-3xl animate-bounce">{moodEmojis[idx]}</span>
                        <span className={`text-xs font-semibold ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                          {day === 'SUN' && 'zzzzZZZ!!!'}
                          {day === 'MON' && 'Again?'}
                          {day === 'TUE' && 'oh God!'}
                          {day === 'WED' && 'Hmm...'}
                          {day === 'THU' && 'Almost there!'}
                          {day === 'FRI' && 'party!!'}
                          {day === 'SAT' && 'hangover'}
                        </span>
                      </div>
                      {/* Arrow pointing down */}
                      <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 ${
                        theme === 'light' ? 'bg-white border-r-2 border-b-2 border-gray-200' : 'bg-gray-800 border-r-2 border-b-2 border-gray-600'
                      } rotate-45`}></div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1 relative">
              {/* Empty cells for days before month starts */}
              {emptyDays.map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className={`aspect-square flex items-center justify-center text-sm transition-colors duration-300 ${theme === 'light' ? 'text-gray-300' : 'text-gray-600'}`}
                />
              ))}

              {/* Calendar days */}
              {days.map((day, dayIndex) => {
                const isDaySelected = isDateSelected(day);
                const isToday =
                  new Date().getDate() === day &&
                  new Date().getMonth() === currentDate.getMonth() &&
                  new Date().getFullYear() === currentDate.getFullYear();
                const hasNote = hasNoteForDate(day);
                const inRange = isDateInRange(day);
                const isStart = isRangeStart(day);
                const isEnd = isRangeEnd(day);

                return (
                  <div 
                    key={day} 
                    className="relative animate-slide-staggered"
                    style={{ animationDelay: `${dayIndex * 20}ms` }}
                  >
                    {/* Range highlight background with shimmer */}
                    {inRange && (
                      <div className={`absolute inset-0 rounded shimmer-effect ${theme === 'light' ? 'bg-blue-100/70' : 'bg-blue-900/50'}`}></div>
                    )}
                    <button
                      onClick={() => handleDateClick(day)}
                      onMouseEnter={() => setHoveredDay(hasNote ? day : null)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`
                        w-full aspect-square flex items-center justify-center text-sm font-medium rounded
                        transition-all duration-200 hover:scale-105 relative z-10 glow-button
                        ${
                          isStart || isEnd
                            ? 'bg-blue-500 text-white font-bold shadow-md'
                            : isDaySelected
                            ? 'bg-blue-500 text-white font-bold shadow-md'
                            : isToday
                            ? theme === 'light'
                              ? 'bg-blue-100 text-blue-700 border-2 border-blue-500 font-bold glow-button'
                              : 'bg-blue-900 text-blue-100 border-2 border-blue-400 font-bold glow-button'
                            : inRange
                            ? 'bg-blue-200/70 text-blue-800 font-semibold'
                            : theme === 'light'
                            ? 'bg-gray-50 text-gray-800 hover:bg-gray-200 border border-gray-200'
                            : 'bg-gray-700 text-gray-200 hover:bg-gray-600 border border-gray-600'
                        }
                      `}
                    >
                      {day}
                      {(hasNote || isStart || isEnd) && (
                        <span className="absolute top-0 right-0 text-yellow-500 text-xs">{isStart ? '🟢' : isEnd ? '🔴' : '⭐'}</span>
                      )}
                    </button>

                    {/* Hover Preview Card */}
                    {hoveredDay === day && hasNote && (
                      <div className={`absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 z-50 w-48 p-3 rounded-lg shadow-lg border ${
                        theme === 'light'
                          ? 'bg-white border-gray-300'
                          : 'bg-gray-700 border-gray-600'
                      }`}>
                        <p className={`text-xs font-semibold uppercase mb-2 ${theme === 'light' ? 'text-blue-600' : 'text-blue-300'}`}>
                          Note for {new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </p>
                        <p className={`text-sm line-clamp-3 ${theme === 'light' ? 'text-gray-700' : 'text-gray-200'}`}>
                          {getNotePreview(day)}
                        </p>
                        <p className={`text-xs mt-2 ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
                          Click to edit
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Notes Section */}
            <div className={`mt-8 pt-6 transition-colors duration-300 animate-fade-in-up ${theme === 'light' ? 'border-t border-gray-300' : 'border-t border-gray-600'}`}>
              {/* Selected Date Display - Minimal Line Style - Only in Single Mode */}
              {!rangeMode && selectedDate && (
                <p className={`mb-4 text-sm font-semibold ${theme === 'light' ? 'text-blue-600' : 'text-blue-300'}`}>
                  📅 {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </p>
              )}

              {/* Range Selection Section - Only in Range Mode */}
              {rangeMode && (rangeStart || rangeEnd) && (
                <div className={`mb-4 p-3 rounded-lg border-2 ${theme === 'light' ? 'bg-blue-50 border-blue-300' : 'bg-blue-900/30 border-blue-600'}`}>
                  <p className={`text-xs font-bold uppercase mb-2 ${theme === 'light' ? 'text-blue-600' : 'text-blue-300'}`}>📅 Date Range</p>
                  <p className={`text-sm mb-3 ${theme === 'light' ? 'text-blue-700' : 'text-blue-200'}`}>
                    {rangeStart && rangeStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    {rangeEnd && ` → ${rangeEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                    {!rangeEnd && ' → (select end date)'}
                  </p>
                  {rangeStart && rangeEnd && (
                    <>
                      <textarea
                        value={rangeNotes}
                        onChange={(e) => setRangeNotes(e.target.value)}
                        placeholder="Add notes for this date range..."
                        className={`w-full p-2 border rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2 ${theme === 'light' ? 'border-gray-300 bg-white text-gray-700' : 'border-gray-600 bg-gray-700 text-gray-200'}`}
                        rows={3}
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveRange}
                          className="flex-1 bg-green-100/60 hover:bg-green-100/80 text-green-700 font-semibold py-1.5 px-2 rounded text-xs transition-all border-2 border-green-400 hover:border-green-500 glow-button"
                        >
                          ✓ Save Range
                        </button>
                        <button
                          onClick={() => {
                            setRangeStart(null);
                            setRangeEnd(null);
                            setRangeNotes('');
                            setEditingRangeId(null);
                          }}
                          className="flex-1 bg-gray-200/60 hover:bg-gray-200/80 text-gray-700 font-semibold py-1.5 px-2 rounded text-xs transition-all border-2 border-gray-400 hover:border-gray-500"
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Saved Ranges Display - Only in Range Mode */}
              {rangeMode && savedRanges.length > 0 && (
                <div className={`mb-4 p-3 rounded-lg border ${theme === 'light' ? 'bg-green-50 border-green-300' : 'bg-green-900/30 border-green-600'}`}>
                  <p className={`text-xs font-bold uppercase mb-2 ${theme === 'light' ? 'text-green-600' : 'text-green-300'}`}>Saved Ranges</p>
                  <div className="space-y-2">
                    {savedRanges.map((range) => (
                      <div key={range.id} className={`p-2 rounded flex justify-between items-start text-xs ${theme === 'light' ? 'bg-white border border-green-200' : 'bg-gray-700 border border-green-600'}`}>
                        <div>
                          <p className={`font-semibold ${theme === 'light' ? 'text-green-700' : 'text-green-300'}`}>
                            {new Date(range.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} → {new Date(range.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </p>
                          {range.content && <p className={`text-xs line-clamp-2 ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>{range.content}</p>}
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEditRange(range)}
                            className="bg-blue-100/60 hover:bg-blue-100/80 text-blue-700 px-1.5 py-0.5 rounded text-xs border border-blue-400 hover:border-blue-500"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteRange(range.id)}
                            className="bg-red-100/60 hover:bg-red-100/80 text-red-700 px-1.5 py-0.5 rounded text-xs border border-red-400 hover:border-red-500"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Single Date Note Section - Only in Single Mode */}
              {!rangeMode && (
                <>
                  <h3 className={`text-sm font-bold mb-3 uppercase tracking-wide transition-colors duration-300 ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                    {selectedDate && getNotesForDate(selectedDate) ? 'Edit Note' : 'Add Note'}
                  </h3>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={selectedDate ? `Add notes for ${selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}...` : 'Select a date first to add notes...'}
                    className={`w-full p-3 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300 ${theme === 'light' ? 'border-gray-300 text-gray-700 bg-gray-50' : 'border-gray-600 text-gray-200 bg-gray-700'}`}
                    rows={4}
                    disabled={!selectedDate}
                  />

                  {/* All Action Buttons - One Row */}
                  {selectedDate && (
                    <div className="mt-4 flex gap-3 w-full">
                      <button
                        onClick={handleSubmitNote}
                        className="flex-1 bg-green-100/60 hover:bg-green-100/80 backdrop-blur-sm text-green-700 font-semibold py-2 px-3 rounded-lg transition-all shadow-md border-2 border-green-400 hover:shadow-lg hover:border-green-500 disabled:opacity-50"
                        disabled={!notes.trim()}
                      >
                        ✓ Save
                      </button>
                      <button
                        onClick={() => setSelectedDate(null)}
                        className="flex-1 bg-orange-100/60 hover:bg-orange-100/80 backdrop-blur-sm text-orange-700 font-semibold py-2 px-3 rounded-lg transition-all shadow-md border-2 border-orange-400 hover:shadow-lg hover:border-orange-500 flex items-center justify-center gap-2"
                        title="Clear selected date"
                      >
                        <X className="w-4 h-4" /> Clear
                      </button>
                      {getNotesForDate(selectedDate) && (
                        <button
                          onClick={() => {
                            const dateKey = selectedDate.toDateString();
                            setSavedNotes(savedNotes.filter(n => n.date !== dateKey));
                            setNotes('');
                          }}
                          className="flex-1 bg-red-100/60 hover:bg-red-100/80 backdrop-blur-sm text-red-700 font-semibold py-2 px-3 rounded-lg transition-all shadow-md border-2 border-red-400 hover:shadow-lg hover:border-red-500 flex items-center justify-center gap-2"
                          title="Delete note for this date"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* Range Mode Helper Text */}
              {rangeMode && !rangeStart && (
                <div className={`p-4 rounded-lg border-2 text-center ${theme === 'light' ? 'bg-purple-50 border-purple-300' : 'bg-purple-900/30 border-purple-600'}`}>
                  <p className={`text-sm font-semibold ${theme === 'light' ? 'text-purple-700' : 'text-purple-300'}`}>
                    📅 Click on a date to start selecting your range
                  </p>
                </div>
              )}

              {/* Range Mode Toggle Button - Bottom */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => {
                    setRangeMode(!rangeMode);
                    setRangeStart(null);
                    setRangeEnd(null);
                    setRangeNotes('');
                    setEditingRangeId(null);
                  }}
                  className={`flex-1 px-4 py-2.5 rounded-lg transition-all duration-500 shadow-md border-2 font-semibold text-sm glow-button ${
                    rangeMode
                      ? 'bg-purple-400/80 border-purple-300 text-white hover:bg-purple-500/90 hover:border-purple-200 hover:shadow-lg'
                      : 'bg-gray-300/60 border-gray-400 text-gray-700 hover:bg-gray-400/80 hover:border-gray-500 hover:shadow-lg'
                  } backdrop-blur-md hover:scale-105`}
                  aria-label="Toggle range date mode"
                  title={rangeMode ? 'Range Mode ON - Click 2 dates for range' : 'Range Mode OFF - Normal single date mode'}
                >
                  {rangeMode ? '🔄 Switch to Single Date' : '📅 Switch to Range Mode'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quote Modal */}
        {showQuote && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowQuote(false)}>
            <div className={`${theme === 'light' ? 'bg-white' : 'bg-gray-800'} rounded-2xl p-8 max-w-sm mx-auto shadow-2xl border-2 border-gradient-to-r from-pink-400 to-purple-500 animate-bounce`}>
              <div className="text-center">
                <p className="text-3xl mb-4">{['✨', '🔥', '💫', '⚡', '🌟'][Math.floor(Math.random() * 5)]}</p>
                <p className={`text-2xl font-bold mb-6 ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
                  {currentQuote}
                </p>
                <button
                  onClick={() => setShowQuote(false)}
                  className="bg-linear-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-bold py-2 px-6 rounded-full transition-all shadow-lg hover:shadow-xl"
                >
                  Got it! 💪
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
