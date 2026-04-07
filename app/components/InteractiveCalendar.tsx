'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Trash2, Calendar } from 'lucide-react';

interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface Note {
  id: string;
  text: string;
  dateRange?: string;
  createdAt: Date;
}

export default function InteractiveCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange>({ start: null, end: null });
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('calendar-notes');
    const savedTheme = localStorage.getItem('calendar-theme');
    const savedRange = localStorage.getItem('calendar-range');

    if (savedNotes) setNotes(JSON.parse(savedNotes));
    if (savedTheme) setTheme(savedTheme as 'light' | 'dark');
    if (savedRange) {
      const range = JSON.parse(savedRange);
      setSelectedRange({
        start: range.start ? new Date(range.start) : null,
        end: range.end ? new Date(range.end) : null,
      });
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('calendar-notes', JSON.stringify(notes));
    localStorage.setItem('calendar-theme', theme);
    localStorage.setItem(
      'calendar-range',
      JSON.stringify({
        start: selectedRange.start?.toISOString(),
        end: selectedRange.end?.toISOString(),
      })
    );
  }, [notes, theme, selectedRange]);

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

    if (!selectedRange.start) {
      setSelectedRange({ ...selectedRange, start: clickedDate });
    } else if (!selectedRange.end) {
      if (clickedDate < selectedRange.start) {
        setSelectedRange({ start: clickedDate, end: selectedRange.start });
      } else {
        setSelectedRange({ ...selectedRange, end: clickedDate });
      }
    } else {
      setSelectedRange({ start: clickedDate, end: null });
    }
  };

  const isDateInRange = (date: Date): boolean => {
    if (!selectedRange.start || !selectedRange.end) return false;
    return date >= selectedRange.start && date <= selectedRange.end;
  };

  const isDateSelected = (date: Date): boolean => {
    if (selectedRange.start && date.toDateString() === selectedRange.start.toDateString()) return true;
    if (selectedRange.end && date.toDateString() === selectedRange.end.toDateString()) return true;
    return false;
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    const dateRangeStr = selectedRange.start
      ? `${selectedRange.start.toDateString()}${selectedRange.end ? ` - ${selectedRange.end.toDateString()}` : ''}`
      : 'General';

    const note: Note = {
      id: Math.random().toString(36).substr(2, 9),
      text: newNote,
      dateRange: dateRangeStr,
      createdAt: new Date(),
    };

    setNotes([note, ...notes]);
    setNewNote('');
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleClearSelection = () => {
    setSelectedRange({ start: null, end: null });
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const bgClass = theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900';
  const cardClass = theme === 'dark' ? 'bg-gray-800' : 'bg-gray-50';
  const borderClass = theme === 'dark' ? 'border-gray-700' : 'border-gray-200';
  const inputClass = theme === 'dark' ? 'bg-gray-700 text-white border-gray-600' : 'bg-white text-gray-900 border-gray-300';
  const hoverClass = theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100';

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold flex items-center gap-2">
            <Calendar className="w-10 h-10 text-blue-500" />
            Calendar Planner
          </h1>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              theme === 'dark' ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-white'
            }`}
          >
            {theme === 'light' ? '🌙' : '☀️'} {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <div className="lg:col-span-2">
            <div className={`${cardClass} rounded-xl shadow-lg overflow-hidden border ${borderClass}`}>
              {/* Hero Image */}
              <div className="relative h-64 bg-gradient-to-br from-blue-400 to-blue-600 overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 256" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="256" fill="url(#grad1)" />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#60a5fa', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#1e40af', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  {/* Mountain and person silhouette */}
                  <polygon points="0,256 100,100 200,140 300,80 400,256" fill="rgba(255,255,255,0.1)" />
                  <circle cx="200" cy="100" r="8" fill="rgba(255,255,255,0.2)" />
                  <text x="200" y="230" fontSize="32" fill="white" textAnchor="middle" fontWeight="bold">
                    {currentDate.toLocaleDateString('en-US', { month: 'long' })}
                  </text>
                </svg>
              </div>

              {/* Calendar Navigation */}
              <div className={`border-b ${borderClass} p-6`}>
                <div className="flex justify-between items-center mb-4">
                  <button
                    onClick={handlePrevMonth}
                    className={`p-2 rounded-lg transition-colors ${hoverClass}`}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <h2 className="text-2xl font-bold">{monthYear}</h2>
                  <button
                    onClick={handleNextMonth}
                    className={`p-2 rounded-lg transition-colors ${hoverClass}`}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                {selectedRange.start && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">
                      Selected: {selectedRange.start.toDateString()}
                      {selectedRange.end && ` - ${selectedRange.end.toDateString()}`}
                    </span>
                    <button
                      onClick={handleClearSelection}
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Calendar Grid */}
              <div className="p-6">
                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center font-bold text-sm text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-2">
                  {emptyDays.map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {days.map((day) => {
                    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                    const inRange = isDateInRange(date);
                    const isSelected = isDateSelected(date);
                    const isToday =
                      date.toDateString() === new Date().toDateString();

                    let dayClass = `p-3 rounded-lg text-center font-medium cursor-pointer transition-all transform hover:scale-105 ${hoverClass}`;

                    if (isSelected) {
                      dayClass += ' bg-blue-500 text-white shadow-lg';
                    } else if (inRange) {
                      dayClass += ` ${theme === 'dark' ? 'bg-blue-900' : 'bg-blue-100'} text-blue-700`;
                    } else if (isToday) {
                      dayClass += ` ${theme === 'dark' ? 'border-2 border-yellow-500' : 'border-2 border-blue-500'}`;
                    } else {
                      dayClass += ` ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`;
                    }

                    return (
                      <button
                        key={day}
                        onClick={() => handleDateClick(day)}
                        onMouseEnter={() => setHoveredDate(date)}
                        onMouseLeave={() => setHoveredDate(null)}
                        className={dayClass}
                      >
                        {day}
                        {isToday && <div className="text-xs mt-1">Today</div>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className={`${cardClass} rounded-xl shadow-lg border ${borderClass} overflow-hidden flex flex-col`}>
            <div className={`border-b ${borderClass} p-6 bg-gradient-to-r from-blue-500 to-purple-500`}>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Plus className="w-5 h-5" /> Notes
              </h3>
            </div>

            <div className="flex-1 flex flex-col p-6">
              {/* Add Note Input */}
              <div className="mb-6">
                <textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && e.ctrlKey) {
                      handleAddNote();
                    }
                  }}
                  placeholder={`Add a note${selectedRange.start ? ' for selected date range' : ''}...`}
                  className={`w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${inputClass}`}
                  rows={4}
                />
                <button
                  onClick={handleAddNote}
                  className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  Add Note
                </button>
              </div>

              {/* Notes List */}
              <div className="flex-1 overflow-y-auto space-y-3">
                {notes.length === 0 ? (
                  <div className="text-center text-gray-400 py-8">
                    <p>No notes yet</p>
                    <p className="text-xs mt-2">Select dates and add notes to get started!</p>
                  </div>
                ) : (
                  notes.map((note) => (
                    <div
                      key={note.id}
                      className={`p-4 rounded-lg border-l-4 border-blue-500 ${
                        theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
                      } hover:shadow-md transition-shadow`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex-1">
                          <p className="text-sm font-medium break-words">{note.text}</p>
                          <p className="text-xs text-gray-500 mt-2">{note.dateRange}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="text-red-500 hover:text-red-700 flex-shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-300 text-center text-gray-600 text-sm">
          <p>Select a date range, add notes, and organize your month with ease.</p>
          <p className="mt-2">💾 Your data is saved locally. 🌓 Toggle between Light & Dark mode.</p>
        </div>
      </div>
    </div>
  );
}
