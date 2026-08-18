"use client";

import { useState } from "react";

const CITY_OPTIONS = ["Melbourne", "Sydney", "Brisbane", "Other"];

const CONTACT_METHOD_OPTIONS = ["WhatsApp", "Email", "Phone Call"];

const VEHICLE_ACCESS_OPTIONS = [
  "Yes, a car",
  "Yes, a van or larger vehicle",
  "No",
];

const STORAGE_CAPACITY_OPTIONS = [
  "Yes, small capacity (a few items)",
  "Yes, large capacity (many items)",
  "No, need immediate pickup/transfer",
];

const SENDING_METHOD_OPTIONS = [
  "Courier/post",
  "Personal transport (I'll travel there)",
  "Need IIM to arrange pickup",
  "Not sure yet",
];

const AVAILABILITY_OPTIONS = [
  "Quarterly collection days only",
  "Ad-hoc, as items come in",
  "Both",
];

const INITIAL_FORM = {
  consent: false,
  updatesOptIn: false,
  fullName: "",
  phone: "",
  email: "",
  city: "",
  cityOther: "",
  suburb: "",
  contactMethod: "",
  vehicleAccess: "",
  storageCapacity: "",
  sendingMethod: "",
  availability: "",
};

function SectionHeader({ title }) {
  return (
    <div className="section-header">
      <div className="section-rule" />
      <h2>{title}</h2>
    </div>
  );
}

function RadioGroup({ name, options, value, onChange }) {
  return (
    <div className="radio-group">
      {options.map((option) => (
        <label className="radio-option" key={option}>
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={(e) => onChange(e.target.value)}
          />
          {option}
        </label>
      ))}
    </div>
  );
}

export default function VolunteerFormPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.consent) {
      nextErrors.consent = "You must consent before submitting.";
    }
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.city) {
      nextErrors.city = "City is required.";
    } else if (form.city === "Other" && !form.cityOther.trim()) {
      nextErrors.cityOther = "Please specify your city.";
    }
    if (!form.suburb.trim()) {
      nextErrors.suburb = "Suburb is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError("");

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          city: form.city === "Other" ? form.cityOther.trim() : form.city,
        }),
      });

      if (!res.ok) {
        throw new Error("Submission failed");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        "Something went wrong submitting your details. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="page">
        <div className="form-shell">
          <div className="confirmation">
            <div className="check-icon">&#10003;</div>
            <h2>Thanks for signing up!</h2>
            <p>
              The IIM team will contact you via your preferred method.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="form-shell">
        <div className="header-banner">
          <div className="emblem">
            <div className="emblem-line emblem-en">International Idol Moksha</div>
            <div className="emblem-line emblem-hi">मूर्ति विसर्जन सेवा</div>
            <div className="emblem-divider">
              <span className="emblem-dot" />
            </div>
          </div>
          <h1>Volunteer Sign-Up</h1>
          <p>Join IIM Family Volunteer Sawa and help coordinate collection logistics.</p>
          <svg
            className="wave-divider"
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
          >
            <path d="M0,30 C300,60 900,0 1200,30 L1200,60 L0,60 Z" fill="#f2ecd9" />
          </svg>
        </div>

        <div className="card">
        <div className="privacy-notice">
          <p>
            IIM collects the information below to coordinate volunteers and
            collection logistics for IIM Family Volunteer Sawa. It is visible
            to the IIM coordination team only, and can be deleted on request
            by emailing{" "}
            <a href="mailto:iidol.moksha@gmail.com">iidol.moksha@gmail.com</a>.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="checkbox-field">
            <input
              type="checkbox"
              id="consent"
              checked={form.consent}
              onChange={(e) => setField("consent", e.target.checked)}
            />
            <label htmlFor="consent">
              I consent to IIM storing my details for volunteer
              coordination.
              <span className="required-mark">*</span>
            </label>
          </div>
          {errors.consent && <div className="error-text">{errors.consent}</div>}

          <div className="checkbox-field">
            <input
              type="checkbox"
              id="updatesOptIn"
              checked={form.updatesOptIn}
              onChange={(e) => setField("updatesOptIn", e.target.checked)}
            />
            <label htmlFor="updatesOptIn">
              Send me WhatsApp/email updates from IIM.
            </label>
          </div>

          <SectionHeader title="Contact Details" />

          <div className="field">
            <label className="field-label" htmlFor="fullName">
              Full Name<span className="required-mark">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              className={errors.fullName ? "has-error" : ""}
              value={form.fullName}
              onChange={(e) => setField("fullName", e.target.value)}
            />
            {errors.fullName && (
              <div className="error-text">{errors.fullName}</div>
            )}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="phone">
              Phone Number<span className="required-mark">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              className={errors.phone ? "has-error" : ""}
              value={form.phone}
              onChange={(e) => setField("phone", e.target.value)}
            />
            {errors.phone && <div className="error-text">{errors.phone}</div>}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className={errors.email ? "has-error" : ""}
              value={form.email}
              onChange={(e) => setField("email", e.target.value)}
            />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>

          <div className="field">
            <div className="field-label">Preferred contact method</div>
            <RadioGroup
              name="contactMethod"
              options={CONTACT_METHOD_OPTIONS}
              value={form.contactMethod}
              onChange={(value) => setField("contactMethod", value)}
            />
          </div>

          <SectionHeader title="Location" />

          <div className="field">
            <label className="field-label" htmlFor="city">
              City<span className="required-mark">*</span>
            </label>
            <select
              id="city"
              className={errors.city ? "has-error" : ""}
              value={form.city}
              onChange={(e) => setField("city", e.target.value)}
            >
              <option value="">Select a city</option>
              {CITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.city && <div className="error-text">{errors.city}</div>}
            {form.city === "Other" && (
              <div style={{ marginTop: "0.6rem" }}>
                <input
                  type="text"
                  placeholder="Please specify your city"
                  className={errors.cityOther ? "has-error" : ""}
                  value={form.cityOther}
                  onChange={(e) => setField("cityOther", e.target.value)}
                />
                {errors.cityOther && (
                  <div className="error-text">{errors.cityOther}</div>
                )}
              </div>
            )}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="suburb">
              Suburb<span className="required-mark">*</span>
            </label>
            <input
              type="text"
              id="suburb"
              className={errors.suburb ? "has-error" : ""}
              placeholder='e.g. "Box Hill", "Parramatta"'
              value={form.suburb}
              onChange={(e) => setField("suburb", e.target.value)}
            />
            {errors.suburb && <div className="error-text">{errors.suburb}</div>}
          </div>

          <SectionHeader title="Logistics & Capability" />

          <div className="field">
            <div className="field-label">Vehicle access</div>
            <RadioGroup
              name="vehicleAccess"
              options={VEHICLE_ACCESS_OPTIONS}
              value={form.vehicleAccess}
              onChange={(value) => setField("vehicleAccess", value)}
            />
          </div>

          <div className="field">
            <div className="field-label">Storage capacity</div>
            <RadioGroup
              name="storageCapacity"
              options={STORAGE_CAPACITY_OPTIONS}
              value={form.storageCapacity}
              onChange={(value) => setField("storageCapacity", value)}
            />
          </div>

          <div className="field">
            <div className="field-label">Sending items to Melbourne</div>
            <RadioGroup
              name="sendingMethod"
              options={SENDING_METHOD_OPTIONS}
              value={form.sendingMethod}
              onChange={(value) => setField("sendingMethod", value)}
            />
          </div>

          <div className="field">
            <div className="field-label">Availability</div>
            <RadioGroup
              name="availability"
              options={AVAILABILITY_OPTIONS}
              value={form.availability}
              onChange={(value) => setField("availability", value)}
            />
          </div>

          <button className="submit-btn" type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit"}
          </button>

          {submitError && <div className="submit-error">{submitError}</div>}
        </form>
        </div>
      </div>
    </div>
  );
}
