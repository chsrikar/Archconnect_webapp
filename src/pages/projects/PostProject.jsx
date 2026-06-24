// FILE: src/pages/projects/PostProject.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import InputField from '../../components/forms/InputField';
import SelectField from '../../components/forms/SelectField';
import RangeSlider from '../../components/forms/RangeSlider';
import FileUpload from '../../components/forms/FileUpload';
import { INDIAN_CITIES, PROJECT_TYPES, DESIGN_STYLES } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';
import { findMatches } from '../../services/aiMatch';
import PageTransition from '../../components/animations/PageTransition';
import toast from 'react-hot-toast';

const STEPS = ['Basics', 'Requirements', 'Media', 'Review & Submit'];

const PostProject = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: '', propertyType: '', city: '', area: '',
    budget: 2000000, timeline: '', description: '', style: '',
    images: [],
  });
  const [errors, setErrors] = useState({});
  const [matches, setMatches] = useState([]);

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: null }));
  };

  const validateStep = () => {
    const errs = {};
    if (step === 0) {
      if (!form.title.trim()) errs.title = 'Title is required';
      if (!form.propertyType) errs.propertyType = 'Select a property type';
      if (!form.city) errs.city = 'Select a city';
      if (!form.area || form.area <= 0) errs.area = 'Enter valid area';
    }
    if (step === 1) {
      if (!form.timeline) errs.timeline = 'Select a timeline';
      if (!form.description.trim()) errs.description = 'Description is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    if (step < STEPS.length - 1) setStep(step + 1);
    if (step === 2) {
      // Generate AI matches for the review step
      const results = findMatches({ budget: form.budget, city: form.city, style: form.style, propertyType: form.propertyType });
      setMatches(results.slice(0, 3));
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    toast.success('Project posted successfully!');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-display font-bold text-text-base mb-2">Post a Project</h1>
          <p className="text-text-muted mb-8">Tell us about your project and get matched with professionals</p>

          {submitted ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card-base text-center py-16">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                <FiCheck className="text-success" size={40} />
              </motion.div>
              <h2 className="text-2xl font-display font-bold text-text-base mb-2">Your project is live! 🎉</h2>
              <p className="text-text-muted mb-2">3 professionals already matched.</p>
              <p className="text-sm text-text-light mb-6">You'll receive applications within 24 hours.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => navigate('/dashboard')} className="btn-primary">Go to Dashboard</button>
                <button onClick={() => navigate('/discover')} className="btn-outline">Browse Professionals</button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  {STEPS.map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                        i < step ? 'bg-success text-white' : i === step ? 'bg-primary text-white' : 'bg-border text-text-muted'
                      }`}>
                        {i < step ? <FiCheck size={14} /> : i + 1}
                      </div>
                      <span className={`text-sm hidden sm:block ${i === step ? 'text-primary font-medium' : 'text-text-muted'}`}>{s}</span>
                    </div>
                  ))}
                </div>
                <div className="w-full h-1.5 bg-border rounded-full">
                  <motion.div className="h-full bg-primary rounded-full" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.3 }} />
                </div>
              </div>

              <div className="card-base">
                <AnimatePresence mode="wait">
                  {/* Step 0 - Basics */}
                  {step === 0 && (
                    <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl font-semibold text-text-base mb-6">Project Basics</h3>
                      <InputField label="Project Title" name="title" value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g., Modern 3BHK Apartment Interior" error={errors.title} required />
                      <SelectField label="Property Type" name="propertyType" value={form.propertyType} onChange={(e) => update('propertyType', e.target.value)} options={Object.values(PROJECT_TYPES)} error={errors.propertyType} required />
                      <SelectField label="City" name="city" value={form.city} onChange={(e) => update('city', e.target.value)} options={INDIAN_CITIES.slice(0, 30)} error={errors.city} required />
                      <InputField label="Area (sqft)" name="area" type="number" value={form.area} onChange={(e) => update('area', e.target.value)} placeholder="e.g., 1200" error={errors.area} required />
                    </motion.div>
                  )}

                  {/* Step 1 - Requirements */}
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl font-semibold text-text-base mb-6">Requirements</h3>
                      <RangeSlider label="Budget" name="budget" min={100000} max={20000000} step={100000} value={form.budget} onChange={(e) => update('budget', Number(e.target.value))} />
                      <SelectField label="Timeline" name="timeline" value={form.timeline} onChange={(e) => update('timeline', e.target.value)} options={['1 month', '2 months', '3 months', '4 months', '6 months', '8 months', '1 year']} error={errors.timeline} required />
                      <SelectField label="Style Preference" name="style" value={form.style} onChange={(e) => update('style', e.target.value)} options={Object.values(DESIGN_STYLES)} />
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-text-base mb-2">Project Description <span className="text-error">*</span></label>
                        <textarea value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe your vision, requirements, and preferences..." rows={5} className={`input-base resize-none ${errors.description ? 'border-error' : ''}`} />
                        {errors.description && <p className="mt-1 text-xs text-error">{errors.description}</p>}
                        <p className="mt-1 text-xs text-text-light">{form.description.length} characters</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2 - Media */}
                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl font-semibold text-text-base mb-2">Reference Images</h3>
                      <p className="text-text-muted text-sm mb-6">Upload inspiration or reference images (optional)</p>
                      <FileUpload label="" accept="image/*" maxFiles={10} onFilesChange={(files) => update('images', files)} />
                    </motion.div>
                  )}

                  {/* Step 3 - Review */}
                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                      <h3 className="text-xl font-semibold text-text-base mb-6">Review & Submit</h3>
                      <div className="bg-surface rounded-lg p-6 mb-6">
                        <dl className="grid grid-cols-2 gap-4 text-sm">
                          <div><dt className="text-text-muted">Title</dt><dd className="font-medium text-text-base">{form.title}</dd></div>
                          <div><dt className="text-text-muted">Type</dt><dd className="font-medium text-text-base">{form.propertyType}</dd></div>
                          <div><dt className="text-text-muted">City</dt><dd className="font-medium text-text-base">{form.city}</dd></div>
                          <div><dt className="text-text-muted">Area</dt><dd className="font-medium text-text-base">{Number(form.area).toLocaleString('en-IN')} sqft</dd></div>
                          <div><dt className="text-text-muted">Budget</dt><dd className="font-semibold text-primary">{formatCurrency(form.budget)}</dd></div>
                          <div><dt className="text-text-muted">Timeline</dt><dd className="font-medium text-text-base">{form.timeline}</dd></div>
                          {form.style && <div><dt className="text-text-muted">Style</dt><dd className="font-medium text-text-base">{form.style}</dd></div>}
                          <div className="col-span-2"><dt className="text-text-muted mb-1">Description</dt><dd className="font-medium text-text-base">{form.description}</dd></div>
                        </dl>
                      </div>

                      {/* AI Match Preview */}
                      {matches.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-text-base mb-3">🤖 AI Match Preview</h4>
                          <div className="space-y-2">
                            {matches.map(m => (
                              <div key={m.id} className="flex items-center gap-3 p-3 bg-surface rounded-lg">
                                <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full" />
                                <div className="flex-1"><p className="text-sm font-medium text-text-base">{m.name}</p><p className="text-xs text-text-muted">{m.city} • Match: {m.matchScore}%</p></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t border-border">
                  <button onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0} className={`flex items-center gap-2 px-6 py-2.5 rounded-md font-medium transition-all ${step === 0 ? 'text-text-light cursor-not-allowed' : 'text-text-base hover:bg-surface'}`}>
                    <FiArrowLeft size={16} /> Back
                  </button>
                  {step < STEPS.length - 1 ? (
                    <button onClick={nextStep} className="btn-primary flex items-center gap-2">
                      Next <FiArrowRight size={16} />
                    </button>
                  ) : (
                    <button onClick={handleSubmit} className="btn-primary flex items-center gap-2 bg-success hover:bg-success/90">
                      <FiCheck size={16} /> Submit Project
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default PostProject;
