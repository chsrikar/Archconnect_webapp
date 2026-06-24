// FILE: src/pages/booking/Booking.jsx
import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiVideo, FiPhone, FiMapPin, FiCheck, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { getProfessionalById } from '../../data';
import { formatCurrency } from '../../utils/formatters';
import { format, addMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, isBefore, startOfDay, getDay, addDays } from 'date-fns';
import PageTransition from '../../components/animations/PageTransition';
import toast from 'react-hot-toast';

const MODES = [
  { id: 'video', label: 'Video Call', icon: FiVideo, description: 'Connect via video' },
  { id: 'phone', label: 'Phone Call', icon: FiPhone, description: 'Quick phone chat' },
  { id: 'inperson', label: 'In-Person', icon: FiMapPin, description: 'Meet at their office' },
];

const TIME_SLOTS = {
  Morning: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
  Afternoon: ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM'],
  Evening: ['4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM'],
};

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const professional = getProfessionalById(id);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedMode, setSelectedMode] = useState('video');
  const [confirmed, setConfirmed] = useState(false);

  // Calendar logic
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Pad start with empty days
    const startDayOfWeek = getDay(monthStart);
    const padding = Array.from({ length: startDayOfWeek }, (_, i) => null);

    return [...padding, ...days];
  }, [currentMonth]);

  const isDateDisabled = (date) => {
    return isBefore(startOfDay(date), startOfDay(new Date())) || getDay(date) === 0;
  };

  const handleConfirm = () => {
    setConfirmed(true);
    toast.success('Booking confirmed! Check your email for details.');
  };

  if (!professional) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-surface flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-display font-bold text-text-base mb-2">Professional not found</h2>
            <button onClick={() => navigate('/discover')} className="btn-primary mt-4">Browse Professionals</button>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-text-base mb-2">Book Consultation</h1>
          <p className="text-text-muted mb-8">Schedule a session with {professional.name}</p>

          {confirmed ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card-base text-center py-16 max-w-lg mx-auto">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <FiCheck className="text-success" size={40} />
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-text-base mb-2">Booking Confirmed!</h2>
              <p className="text-text-muted mb-2">{format(selectedDate, 'EEEE, MMMM d, yyyy')} at {selectedTime}</p>
              <p className="text-text-muted mb-6">{MODES.find(m => m.id === selectedMode)?.label} with {professional.name}</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => navigate('/dashboard')} className="btn-primary">Go to Dashboard</button>
                <button onClick={() => navigate('/messages')} className="btn-outline">Message {professional.name.split(' ')[0]}</button>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left - Calendar & Slots */}
              <div className="lg:col-span-2 space-y-6">
                {/* Mode Selection */}
                <div className="card-base">
                  <h3 className="text-lg font-semibold text-text-base mb-4">Consultation Mode</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {MODES.map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setSelectedMode(mode.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-center ${
                          selectedMode === mode.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/30'
                        }`}
                      >
                        <mode.icon size={24} className={selectedMode === mode.id ? 'text-primary mx-auto mb-2' : 'text-text-muted mx-auto mb-2'} />
                        <p className="text-sm font-semibold text-text-base">{mode.label}</p>
                        <p className="text-xs text-text-muted mt-0.5">{mode.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calendar */}
                <div className="card-base">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-text-base">Select Date</h3>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setCurrentMonth(addMonths(currentMonth, -1))} className="p-1.5 hover:bg-surface rounded-md"><FiChevronLeft /></button>
                      <span className="font-medium text-text-base min-w-[140px] text-center">{format(currentMonth, 'MMMM yyyy')}</span>
                      <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1.5 hover:bg-surface rounded-md"><FiChevronRight /></button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                      <div key={d} className="text-center text-xs font-semibold text-text-muted py-2">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((day, i) => (
                      <div key={i} className="aspect-square">
                        {day ? (
                          <button
                            onClick={() => !isDateDisabled(day) && setSelectedDate(day)}
                            disabled={isDateDisabled(day)}
                            className={`w-full h-full rounded-lg text-sm font-medium transition-all ${
                              selectedDate && isSameDay(day, selectedDate)
                                ? 'bg-primary text-white'
                                : isToday(day)
                                ? 'bg-primary/10 text-primary font-bold'
                                : isDateDisabled(day)
                                ? 'text-text-light cursor-not-allowed'
                                : 'text-text-base hover:bg-surface'
                            }`}
                          >
                            {format(day, 'd')}
                          </button>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card-base">
                    <h3 className="text-lg font-semibold text-text-base mb-4">Select Time — {format(selectedDate, 'EEE, MMM d')}</h3>
                    {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                      <div key={period} className="mb-4">
                        <h4 className="text-sm font-medium text-text-muted mb-2">{period}</h4>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                          {slots.map(slot => (
                            <button
                              key={slot}
                              onClick={() => setSelectedTime(slot)}
                              className={`py-2 px-3 rounded-md text-sm font-medium transition-all ${
                                selectedTime === slot
                                  ? 'bg-primary text-white'
                                  : 'bg-surface text-text-base hover:bg-primary/10 hover:text-primary'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Right - Summary */}
              <div className="lg:sticky lg:top-24 self-start">
                <div className="card-base">
                  <h3 className="text-lg font-semibold text-text-base mb-4">Booking Summary</h3>

                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                    <img src={professional.avatar} alt={professional.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-semibold text-text-base">{professional.name}</h4>
                      <p className="text-xs text-text-muted capitalize">{professional.type} • {professional.city}</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Mode</span>
                      <span className="font-medium text-text-base">{MODES.find(m => m.id === selectedMode)?.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Date</span>
                      <span className="font-medium text-text-base">{selectedDate ? format(selectedDate, 'MMM d, yyyy') : '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Time</span>
                      <span className="font-medium text-text-base">{selectedTime || '—'}</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-border">
                      <span className="text-text-muted">Consultation Fee</span>
                      <span className="font-semibold text-primary text-lg">₹500</span>
                    </div>
                  </div>

                  <button
                    onClick={handleConfirm}
                    disabled={!selectedDate || !selectedTime}
                    className={`w-full py-3 rounded-md font-semibold transition-all ${
                      selectedDate && selectedTime
                        ? 'btn-primary'
                        : 'bg-border text-text-light cursor-not-allowed'
                    }`}
                  >
                    Confirm & Proceed to Payment
                  </button>
                  <p className="text-xs text-text-light text-center mt-3">
                    You won't be charged until the consultation begins
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default Booking;
