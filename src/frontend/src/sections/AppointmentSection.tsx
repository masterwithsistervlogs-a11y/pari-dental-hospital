import { createActor } from "@/backend";
import type { backendInterface } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useActor } from "@caffeineai/core-infrastructure";
import { CalendarCheck, CheckCircle, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const TREATMENTS = [
  "Teeth Cleaning",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Dental Implants",
  "Braces & Aligners",
  "Smile Makeover",
  "Other",
];

interface FormState {
  name: string;
  phone: string;
  treatment: string;
  date: string;
}

interface FieldError {
  name?: string;
  phone?: string;
  treatment?: string;
  date?: string;
}

function validate(form: FormState): FieldError {
  const errors: FieldError = {};
  if (!form.name.trim()) errors.name = "Full name is required.";
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[+\d\s\-()]{7,15}$/.test(form.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!form.treatment) errors.treatment = "Please select a treatment.";
  if (!form.date) {
    errors.date = "Preferred date is required.";
  } else if (new Date(form.date) < new Date(new Date().toDateString())) {
    errors.date = "Please choose a future date.";
  }
  return errors;
}

function SuccessCard({
  bookingId,
  name,
  onReset,
}: { bookingId: string; name: string; onReset: () => void }) {
  return (
    <motion.div
      data-ocid="appointment-success"
      className="flex flex-col items-center text-center py-10 px-6 gap-5"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <CheckCircle className="w-9 h-9 text-primary" />
      </div>
      <div>
        <h3 className="font-display font-bold text-xl text-foreground mb-1">
          Appointment Requested!
        </h3>
        <p className="font-body text-muted-foreground text-sm">
          Thank you, <strong>{name}</strong>. We'll confirm your appointment
          shortly.
        </p>
      </div>
      <div className="bg-primary/10 rounded-xl px-6 py-3">
        <p className="font-body text-xs text-muted-foreground mb-1">
          Your Booking ID
        </p>
        <p className="font-display font-bold text-lg text-primary tracking-wide">
          {bookingId}
        </p>
      </div>
      <p className="font-body text-xs text-muted-foreground">
        Our team will call you at the provided number to confirm. <br />
        For urgent care, call{" "}
        <a
          href="tel:+919884242784"
          className="text-primary font-medium hover:underline"
        >
          +91 98842 42784
        </a>
        .
      </p>
      <Button
        variant="outline"
        onClick={onReset}
        data-ocid="appointment-reset-btn"
        className="border-primary text-primary hover:bg-primary/5"
      >
        Book Another
      </Button>
    </motion.div>
  );
}

export default function AppointmentSection() {
  const { actor } = useActor<backendInterface>(createActor);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    treatment: "",
    date: "",
  });
  const [errors, setErrors] = useState<FieldError>({});
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const today = new Date().toISOString().split("T")[0];

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setSubmitError(null);
    try {
      const result = await actor!.bookAppointment({
        fullName: form.name,
        phone: form.phone,
        treatmentType: form.treatment,
        preferredDate: form.date,
      });
      if (result.__kind__ === "ok") {
        setBookingId(`PDH-${result.ok.toString()}`);
      } else {
        setSubmitError(result.err || "Booking failed. Please try again.");
      }
    } catch {
      setSubmitError("Could not submit appointment. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setForm({ name: "", phone: "", treatment: "", date: "" });
    setErrors({});
    setBookingId(null);
    setSubmitError(null);
  }

  return (
    <section id="appointment" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left info panel */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block font-body text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4">
              Book an Appointment
            </span>
            <h2 className="section-heading mb-4">
              Your Smile is
              <br />
              <span className="text-primary">One Step Away</span>
            </h2>
            <p className="section-subtext mb-8">
              Fill the form and our team will confirm your appointment within 2
              hours during clinic hours. Walk-ins also welcome.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: "📞",
                  title: "Instant Confirmation",
                  desc: "We call you back within 2 hours",
                },
                {
                  icon: "🏥",
                  title: "Expert Dentists",
                  desc: "15+ years of specialized experience",
                },
                {
                  icon: "💰",
                  title: "Transparent Pricing",
                  desc: "No hidden charges, free consultation",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-lg">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">
                      {item.title}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 p-4 bg-primary/5 rounded-xl border border-primary/20">
              <CalendarCheck className="w-6 h-6 text-primary shrink-0" />
              <p className="font-body text-sm text-foreground">
                <span className="font-semibold">Mon–Sat: 9 AM – 8 PM</span> ·{" "}
                <span className="text-muted-foreground">Sun: 10 AM – 4 PM</span>
              </p>
            </div>
          </motion.div>

          {/* Form card */}
          <motion.div
            className="bg-card rounded-3xl border border-border shadow-subtle overflow-hidden"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-primary px-6 py-4">
              <h3 className="font-display font-bold text-primary-foreground text-base">
                Book Your Appointment
              </h3>
              <p className="font-body text-xs text-primary-foreground/70 mt-0.5">
                Free consultation · No commitment
              </p>
            </div>

            <AnimatePresence mode="wait">
              {bookingId ? (
                <SuccessCard
                  key="success"
                  bookingId={bookingId}
                  name={form.name}
                  onReset={handleReset}
                />
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  data-ocid="appointment-form"
                  className="p-6 space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                >
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="appt-name"
                      className="font-body text-sm font-medium"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="appt-name"
                      data-ocid="appointment-name"
                      type="text"
                      placeholder="e.g. Priya Sharma"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-err" : undefined}
                      className={errors.name ? "border-destructive" : ""}
                    />
                    {errors.name && (
                      <p
                        id="name-err"
                        className="font-body text-xs text-destructive"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="appt-phone"
                      className="font-body text-sm font-medium"
                    >
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="appt-phone"
                      data-ocid="appointment-phone"
                      type="tel"
                      placeholder="+91 98842 42784"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-err" : undefined}
                      className={errors.phone ? "border-destructive" : ""}
                    />
                    {errors.phone && (
                      <p
                        id="phone-err"
                        className="font-body text-xs text-destructive"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Treatment */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="appt-treatment"
                      className="font-body text-sm font-medium"
                    >
                      Treatment Type <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={form.treatment}
                      onValueChange={(v) => handleChange("treatment", v)}
                    >
                      <SelectTrigger
                        id="appt-treatment"
                        data-ocid="appointment-treatment"
                        aria-invalid={!!errors.treatment}
                        className={errors.treatment ? "border-destructive" : ""}
                      >
                        <SelectValue placeholder="Select a treatment" />
                      </SelectTrigger>
                      <SelectContent>
                        {TREATMENTS.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.treatment && (
                      <p className="font-body text-xs text-destructive">
                        {errors.treatment}
                      </p>
                    )}
                  </div>

                  {/* Date */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="appt-date"
                      className="font-body text-sm font-medium"
                    >
                      Preferred Date <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="appt-date"
                      data-ocid="appointment-date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? "date-err" : undefined}
                      className={errors.date ? "border-destructive" : ""}
                    />
                    {errors.date && (
                      <p
                        id="date-err"
                        className="font-body text-xs text-destructive"
                      >
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p className="font-body text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    data-ocid="appointment-submit"
                    disabled={loading || !actor}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold text-base py-3 rounded-xl transition-smooth"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting…
                      </span>
                    ) : (
                      "Confirm Appointment"
                    )}
                  </Button>
                  <p className="font-body text-xs text-muted-foreground text-center">
                    By submitting, you agree to be contacted by our team.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
