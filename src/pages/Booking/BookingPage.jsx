import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  Info,
  MapPin,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopHeader from '../../components/navigation/TopHeader';
import { useApp } from '../../context/AppContext';
import { SERVICES } from '../../data/services';

const TIME_SLOTS = [
  '08:30 AM - 09:30 AM',
  '10:00 AM - 11:00 AM',
  '11:30 AM - 12:30 PM',
  '02:00 PM - 03:00 PM',
  '03:30 PM - 04:30 PM',
  '05:00 PM - 06:00 PM',
];

const SUPPORT_TYPES = [
  'Skilled Nursing Visit',
  'In-Home Therapy Session',
  'Daily Living Assistance',
  'Caregiver Respite Support',
  'Initial Consultation & Evaluation',
];

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addBooking, profile } = useApp();

  const initialServiceId = searchParams.get('service') || SERVICES[0].id;
  const todayStr = new Date().toISOString().split('T')[0];

  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const [form, setForm] = useState({
    serviceId: SERVICES.some((s) => s.id === initialServiceId)
      ? initialServiceId
      : SERVICES[0].id,
    patientName: profile.fullName || '',
    age: '72',
    gender: profile.gender || 'Female',
    phone: profile.phone || '',
    email: profile.email || '',
    careFor: 'Myself',
    careRequirements: '',
    notes: '',
    supportType: SUPPORT_TYPES[0],
    date: '',
    timeSlot: TIME_SLOTS[0],
    address: profile.address || '',
    city: profile.city || '',
    state: profile.state || 'TX',
    zip: profile.zip || '',
    directions: '',
  });

  const selectedService =
    SERVICES.find((s) => s.id === form.serviceId) || SERVICES[0];

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (currentStep) => {
    const nextErrors = {};
    if (currentStep === 2) {
      if (!form.patientName.trim()) nextErrors.patientName = 'Full name is required';
      if (!form.age.trim() || Number(form.age) <= 0)
        nextErrors.age = 'Valid age is required';
      if (!form.phone.trim()) nextErrors.phone = 'Contact number is required';
      if (!form.email.trim() || !form.email.includes('@'))
        nextErrors.email = 'Valid email is required';
    }
    if (currentStep === 3) {
      if (!form.careRequirements.trim())
        nextErrors.careRequirements = 'Please describe care requirements';
    }
    if (currentStep === 4) {
      if (!form.date) {
        nextErrors.date = 'Please select a preferred date';
      } else if (form.date < todayStr) {
        nextErrors.date = 'Past dates cannot be selected';
      }
      if (!form.timeSlot) nextErrors.timeSlot = 'Please select a time slot';
    }
    if (currentStep === 5) {
      if (!form.address.trim()) nextErrors.address = 'Street address is required';
      if (!form.city.trim()) nextErrors.city = 'City is required';
      if (!form.state.trim()) nextErrors.state = 'State is required';
      if (!form.zip.trim()) nextErrors.zip = 'ZIP code is required';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(6, s + 1));
    }
  };

  const handleBack = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = () => {
    const record = addBooking({
      ...form,
      serviceName: selectedService.name,
    });
    setSubmittedRecord(record);
    setStep(7);
  };

  if (step === 7 && submittedRecord) {
    return (
      <div className="animate-fade-up">
        <TopHeader title="Request Submitted" showBrand={false} />
        <div className="px-4 pt-6">
          <div className="rounded-3xl border border-brand-100 bg-white p-6 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700 animate-fade-up">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-slate-900">
              Request Submitted!
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Your request has been submitted successfully. Our team will
              contact you to discuss next steps.
            </p>

            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800 border border-amber-200">
              <Info className="h-3.5 w-3.5" />
              Demo Request Only — Not a Confirmed Appointment
            </div>

            <div className="mt-5 space-y-2.5 rounded-2xl bg-slate-50 p-4 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Reference</span>
                <span className="font-bold text-slate-900">
                  {submittedRecord.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Service</span>
                <span className="font-bold text-brand-700">
                  {submittedRecord.serviceName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Preferred Date</span>
                <span className="font-semibold text-slate-800">
                  {submittedRecord.date}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Preferred Time</span>
                <span className="font-semibold text-slate-800">
                  {submittedRecord.timeSlot}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/bookings')}
                className="w-full rounded-xl bg-brand-700 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-brand-800"
              >
                View My Bookings
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-up pb-24">
      <TopHeader
        title="Request Care Service"
        subtitle={`Step ${step} of 6 — Frontend Demo`}
        showBack
      />

      {/* Step Progress Bar */}
      <div className="bg-white px-4 pb-3 pt-2 border-b border-slate-100">
        <div className="grid grid-cols-6 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx <= step ? 'bg-brand-600' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">
        {/* Step 1: Select Service */}
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="text-base font-extrabold text-slate-900">
              Select a Healthcare Service
            </h2>
            <p className="text-xs text-slate-500">
              Choose the service you would like to request.
            </p>
            <div className="space-y-2.5">
              {SERVICES.map((service) => {
                const active = form.serviceId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => updateField('serviceId', service.id)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600'
                        : 'border-slate-200 bg-white hover:border-brand-300'
                    }`}
                  >
                    <div className="pr-3">
                      <p className="text-sm font-bold text-slate-900">
                        {service.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {service.category}
                      </p>
                    </div>
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? 'border-brand-600 bg-brand-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Patient Information */}
        {step === 2 && (
          <div className="space-y-3.5">
            <h2 className="text-base font-extrabold text-slate-900">
              Patient Information
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Patient Full Name *
              </label>
              <input
                type="text"
                value={form.patientName}
                onChange={(e) => updateField('patientName', e.target.value)}
                placeholder="e.g. Eleanor Vance"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.patientName && (
                <p className="mt-1 text-[11px] text-red-600">
                  {errors.patientName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Age *
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={form.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                />
                {errors.age && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.age}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Gender
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => updateField('gender', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Contact Number *
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="(713) 555-0192"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.phone && (
                <p className="mt-1 text-[11px] text-red-600">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Email Address *
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.email && (
                <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Care Requirements */}
        {step === 3 && (
          <div className="space-y-3.5">
            <h2 className="text-base font-extrabold text-slate-900">
              Care Requirements
            </h2>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Who needs care?
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {['Myself', 'Family Member'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateField('careFor', option)}
                    className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                      form.careFor === option
                        ? 'border-brand-600 bg-brand-50 text-brand-800'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Preferred Type of Support
              </label>
              <select
                value={form.supportType}
                onChange={(e) => updateField('supportType', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500"
              >
                {SUPPORT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Describe Care Requirements *
              </label>
              <textarea
                rows={3}
                value={form.careRequirements}
                onChange={(e) =>
                  updateField('careRequirements', e.target.value)
                }
                placeholder="Tell us about the care or support needed..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.careRequirements && (
                <p className="mt-1 text-[11px] text-red-600">
                  {errors.careRequirements}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Relevant Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Any mobility, language, or scheduling notes..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>
          </div>
        )}

        {/* Step 4: Preferred Appointment */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              Preferred Appointment
            </h2>
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Calendar className="h-4 w-4 text-brand-700" />
                Select Preferred Date *
              </label>
              <input
                type="date"
                min={todayStr}
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.date && (
                <p className="mt-1 text-[11px] text-red-600">{errors.date}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Clock className="h-4 w-4 text-brand-700" />
                Select Preferred Time Slot *
              </label>
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => updateField('timeSlot', slot)}
                    className={`rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition ${
                      form.timeSlot === slot
                        ? 'border-brand-600 bg-brand-50 text-brand-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Address */}
        {step === 5 && (
          <div className="space-y-3.5">
            <h2 className="text-base font-extrabold text-slate-900">
              Home Visit Address
            </h2>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Street Address *
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder="1420 Westheimer Rd, Apt 4B"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              {errors.address && (
                <p className="mt-1 text-[11px] text-red-600">{errors.address}</p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="col-span-1">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  City *
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                />
                {errors.city && (
                  <p className="mt-1 text-[11px] text-red-600">{errors.city}</p>
                )}
              </div>
              <div className="col-span-1">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  State *
                </label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
              <div className="col-span-1">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  ZIP *
                </label>
                <input
                  type="text"
                  value={form.zip}
                  onChange={(e) => updateField('zip', e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Additional Directions (Optional)
              </label>
              <textarea
                rows={2}
                value={form.directions}
                onChange={(e) => updateField('directions', e.target.value)}
                placeholder="Gate code, parking info, or entrance notes..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
            </div>
          </div>
        )}

        {/* Step 6: Review Request */}
        {step === 6 && (
          <div className="space-y-3.5">
            <h2 className="text-base font-extrabold text-slate-900">
              Review Your Request
            </h2>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 flex items-start gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                This is a frontend demo request. No real appointment is booked
                until our team contacts you.
              </span>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-900">
                  Selected Service
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1 font-semibold text-brand-700"
                >
                  <Edit3 className="h-3 w-3" /> Edit
                </button>
              </div>
              <p className="font-semibold text-brand-800">
                {selectedService.name} ({form.supportType})
              </p>

              <div className="flex items-center justify-between border-b border-slate-100 pb-2 pt-1">
                <span className="flex items-center gap-1.5 font-bold text-slate-900">
                  <User className="h-3.5 w-3.5 text-brand-700" /> Patient
                </span>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1 font-semibold text-brand-700"
                >
                  <Edit3 className="h-3 w-3" /> Edit
                </button>
              </div>
              <p className="text-slate-600">
                {form.patientName} • {form.age} yrs • {form.gender}
                <br />
                {form.phone} • {form.email}
              </p>

              <div className="flex items-center justify-between border-b border-slate-100 pb-2 pt-1">
                <span className="flex items-center gap-1.5 font-bold text-slate-900">
                  <Calendar className="h-3.5 w-3.5 text-brand-700" /> Schedule
                </span>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1 font-semibold text-brand-700"
                >
                  <Edit3 className="h-3 w-3" /> Edit
                </button>
              </div>
              <p className="text-slate-600">
                {form.date} • {form.timeSlot}
              </p>

              <div className="flex items-center justify-between border-b border-slate-100 pb-2 pt-1">
                <span className="flex items-center gap-1.5 font-bold text-slate-900">
                  <MapPin className="h-3.5 w-3.5 text-brand-700" /> Address
                </span>
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="inline-flex items-center gap-1 font-semibold text-brand-700"
                >
                  <Edit3 className="h-3 w-3" /> Edit
                </button>
              </div>
              <p className="text-slate-600">
                {form.address}, {form.city}, {form.state} {form.zip}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 gap-2.5 border-t border-slate-100 bg-white/95 px-4 py-3 backdrop-blur-md">
        {step > 1 && (
          <button
            type="button"
            onClick={handleBack}
            className="flex-1 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            Back
          </button>
        )}
        {step < 6 ? (
          <button
            type="button"
            onClick={handleNext}
            className="flex-[2] rounded-2xl bg-brand-700 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-[2] rounded-2xl bg-brand-700 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800"
          >
            Submit Request
          </button>
        )}
      </div>
    </div>
  );
}
