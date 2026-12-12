"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

// TODO: set once confirmed (e.g. Ivan's Calendly link). Leave empty to show the thank-you message.
const SCHEDULER_URL = "";

const AUM_OPTIONS = [
  "Under $100M",
  "$100M–$499M",
  "$500M–$999M",
  "$1B–$2B",
  "Over $2B–$10B",
  "Over $10B",
  "Not applicable / Prefer not to disclose",
];

const INTEREST_OPTIONS = [
  "Asset Tokenization",
  "Capital Velocity Infrastructure",
  "Tokenization Infrastructure Evaluation",
  "Existing Platform Replacement or Migration",
  "Compliance and Governance",
  "Distribution and Market Connectivity",
  "Integrations and Partnerships",
  "Other / Still Exploring",
];

const READINESS_OPTIONS = [
  "Exploring tokenization for the first time",
  "Actively evaluating infrastructure providers",
  "Planning a tokenization initiative",
  "Currently implementing tokenization",
  "Already operating tokenized assets",
  "Looking to replace or improve existing infrastructure",
  "Not sure",
];

declare global {
  interface Window {
    cfields?: Record<string, string>;
    _show_thank_you?: (id: string, message: string, trackcmp_url?: string, email?: string) => void;
    _show_error?: (id: string, message: string, html?: string) => void;
    _show_field_error?: (id: string, field: string, message: string, highlight?: string) => void;
    _load_script?: (url: string, callback?: (() => void) | null, isSubmit?: boolean) => void;
    _form_callback?: (id: string) => void;
    recaptcha_callback?: () => void;
    grecaptcha?: any;
    visitorGlobalObjectAlias?: string;
    NomyxAttribution?: {
      values: (cta?: string) => Record<string, string>;
      fill: (form: HTMLFormElement | null, cta?: string) => void;
    };
  }
}

function CustomSelect({
  id,
  name,
  label,
  options,
  value,
  onChange,
  placeholder = "Select one",
}: {
  id: string;
  name: string;
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="_field-wrapper relative" ref={containerRef}>
      <input type="hidden" id={id} name={name} value={value} />
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between px-3.5 py-3 rounded-[10px] text-[15px] border transition-all duration-150 text-left cursor-pointer ${
          open
            ? "border-[#215EC7] bg-white ring-4 ring-[#215EC7]/15 shadow-sm"
            : "border-[#D3DBE7] bg-[#F7F9FC] hover:border-[#B8C5D8] hover:bg-white"
        }`}
      >
        <span className={value ? "text-[#0A1128] font-medium" : "text-[#8A94A6]"}>
          {value || placeholder}
        </span>
        <ChevronDown
          size={18}
          className={`text-[#42546E] transition-transform duration-200 shrink-0 ${
            open ? "rotate-180 text-[#215EC7]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 bg-white border border-[#D3DBE7] rounded-xl shadow-[0_14px_35px_-8px_rgba(10,17,40,0.18)] py-1.5 max-h-64 overflow-y-auto"
            role="listbox"
          >
            <div
              role="option"
              aria-selected={value === ""}
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className={`flex items-center justify-between px-4 py-2.5 text-[14.5px] cursor-pointer transition-colors ${
                value === ""
                  ? "bg-[#EAF1FD] text-[#215EC7] font-semibold"
                  : "text-[#8A94A6] hover:bg-[#F2F9FF] hover:text-[#215EC7]"
              }`}
            >
              <span>{placeholder}</span>
              {value === "" && <Check size={16} className="text-[#215EC7]" />}
            </div>
            {options.map((option) => {
              const isSelected = value === option;
              return (
                <div
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between px-4 py-2.5 text-[14.5px] cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-[#EAF1FD] text-[#215EC7] font-semibold"
                      : "text-[#0A1128] hover:bg-[#F2F9FF] hover:text-[#215EC7]"
                  }`}
                >
                  <span>{option}</span>
                  {isSelected && <Check size={16} className="text-[#215EC7] shrink-0 ml-2" />}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FitReviewForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [thankYouMessage, setThankYouMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [aum, setAum] = useState("");
  const [interest, setInterest] = useState("");
  const [readiness, setReadiness] = useState("");

  useEffect(() => {
    // ActiveCampaign Form 5 custom field mappings
    window.cfields = {
      "23": "job_title",
      "20": "assets_under_management",
      "21": "primary_area_of_interest",
      "22": "tokenization_readiness",
      "15": "contact_message",
      "24": "originating_cta",
      "25": "source_page",
      "26": "utm_source",
      "27": "utm_medium",
      "28": "utm_campaign",
      "29": "utm_content",
      "30": "utm_term",
    };

    // Populate hidden attribution fields (24-30) from URL, sessionStorage, or referrer
    const form = formRef.current;
    if (form) {
      const url = new URLSearchParams(window.location.search);
      let ref = "";
      try {
        const r = document.referrer ? new URL(document.referrer) : null;
        if (r) {
          ref = r.host === window.location.host ? r.pathname : r.host;
        }
      } catch {
        // ignore invalid referrer
      }

      let savedUtm: Record<string, string> = {};
      try {
        savedUtm = JSON.parse(sessionStorage.getItem("nx_utm") || "{}");
      } catch {
        savedUtm = {};
      }

      const attrMap: Record<string, [string, string?]> = {
        "24": ["originating_cta", "direct"],
        "25": ["source_page", ref || "direct"],
        "26": ["utm_source"],
        "27": ["utm_medium"],
        "28": ["utm_campaign"],
        "29": ["utm_content"],
        "30": ["utm_term"],
      };

      Object.keys(attrMap).forEach((fieldNum) => {
        const el = form.querySelector<HTMLInputElement>(`[name="field[${fieldNum}]"]`);
        const [paramKey, fallback] = attrMap[fieldNum];
        if (el && !el.value) {
          el.value = url.get(paramKey) || savedUtm[paramKey] || fallback || "";
        }
      });

      // Also invoke global NomyxAttribution.fill if available
      if (window.NomyxAttribution?.fill) {
        window.NomyxAttribution.fill(form);
      }
    }

    // ActiveCampaign JSONP callbacks
    window._form_callback = (id) => {
      if (String(id) !== "5") return;
      if (SCHEDULER_URL && formRef.current) {
        const scheduler = new URL(SCHEDULER_URL);
        const nameInput = formRef.current.querySelector<HTMLInputElement>('[name="fullname"]');
        const emailInput = formRef.current.querySelector<HTMLInputElement>('[name="email"]');
        if (nameInput?.value) scheduler.searchParams.set("name", nameInput.value);
        if (emailInput?.value) scheduler.searchParams.set("email", emailInput.value);
        window.location.href = scheduler.toString();
      }
    };

    window._show_thank_you = (id, message, trackcmp_url, email) => {
      setIsSubmitting(false);
      setSubmitted(true);
      setThankYouMessage(
        message?.trim() ||
          "Your details have been received. The Nomyx team will be in touch to schedule your review."
      );

      try {
        const vgoAlias =
          typeof window.visitorGlobalObjectAlias === "undefined"
            ? "vgo"
            : window.visitorGlobalObjectAlias;
        const visitorObject = (window as any)[vgoAlias];
        if (email && typeof visitorObject !== "undefined") {
          visitorObject("setEmail", email);
          visitorObject("update");
        } else if (trackcmp_url && window._load_script) {
          window._load_script(trackcmp_url);
        }
      } catch {
        // ignore tracking errors
      }

      if (typeof window._form_callback === "function") {
        window._form_callback(id);
      }
    };

    window._show_error = (_id, message) => {
      setIsSubmitting(false);
      setErrorMessage(message || "Sorry, your submission failed. Please try again.");
    };

    window._show_field_error = (_id, field, message) => {
      setIsSubmitting(false);
      setErrorMessage(message || "Please check the entered information.");
      const input = formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`);
      input?.focus();
    };

    window._load_script = (url, callback, isSubmit) => {
      const head = document.querySelector("head");
      const script = document.createElement("script");
      script.charset = "utf-8";
      script.src = url;
      if (callback) {
        script.onload = () => {
          callback();
        };
      }
      script.onerror = () => {
        if (isSubmit) {
          if (script.src.length > 10000) {
            setErrorMessage(
              "Sorry, your submission failed. Please shorten your responses and try again."
            );
          } else {
            setErrorMessage("Sorry, your submission failed. Please try again.");
          }
          setIsSubmitting(false);
        }
      };
      head?.appendChild(script);
    };

    // Initialize Google reCAPTCHA
    window.recaptcha_callback = () => {
      const el = document.querySelector<HTMLElement>("#cform .g-recaptcha");
      if (el && window.grecaptcha) {
        try {
          window.grecaptcha.render(el, {
            sitekey: "6LcwIw8TAAAAACP1ysM08EhCgzd6q5JAOUR1a0Go",
          });
        } catch {
          // ignore if already rendered
        }
      }
    };

    if (!document.querySelector('script[src*="recaptcha/api.js"]')) {
      const scriptRecaptcha = document.createElement("script");
      scriptRecaptcha.src =
        "https://www.google.com/recaptcha/api.js?onload=recaptcha_callback&render=explicit";
      scriptRecaptcha.async = true;
      scriptRecaptcha.defer = true;
      document.body.appendChild(scriptRecaptcha);
    } else if (window.grecaptcha) {
      window.recaptcha_callback();
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    const form = formRef.current;
    if (!form) return;

    const fullNameInput = form.querySelector<HTMLInputElement>('input[name="fullname"]');
    const emailInput = form.querySelector<HTMLInputElement>('input[name="email"]');
    const companyInput = form.querySelector<HTMLInputElement>('input[name="customer_account"]');

    if (!fullNameInput?.value.trim()) {
      setErrorMessage("Please enter your full name.");
      fullNameInput?.focus();
      return;
    }

    const emailValue = emailInput?.value.trim() || "";
    if (
      !emailValue ||
      !/^[\+_a-z0-9-'&=]+(\.[\+_a-z0-9-']+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,})$/i.test(
        emailValue
      )
    ) {
      setErrorMessage("Please enter a valid work email address.");
      emailInput?.focus();
      return;
    }

    if (!companyInput?.value.trim()) {
      setErrorMessage("Please enter your company or organization.");
      companyInput?.focus();
      return;
    }

    if (typeof window !== "undefined" && window.grecaptcha) {
      const captchaResponse = window.grecaptcha.getResponse();
      if (!captchaResponse) {
        setErrorMessage("Please verify you are human before continuing.");
        return;
      }
    }

    setIsSubmitting(true);

    const formData = new FormData(form);
    const searchParams = new URLSearchParams();
    formData.forEach((value, key) => {
      searchParams.append(key, value.toString());
    });

    const serialized = searchParams.toString().replace(/%0A/g, "\\n");

    if (window._load_script) {
      window._load_script(
        "https://nomyx.activehosted.com/proc.php?" + serialized + "&jsonp=true",
        null,
        true
      );
    } else {
      fetch("https://nomyx.activehosted.com/proc.php", {
        method: "POST",
        body: formData,
        mode: "no-cors",
      })
        .then(() => {
          setIsSubmitting(false);
          setSubmitted(true);
          setThankYouMessage(
            "Your details have been received. The Nomyx team will be in touch to schedule your review."
          );
          if (typeof window._form_callback === "function") {
            window._form_callback("5");
          }
        })
        .catch(() => {
          setIsSubmitting(false);
          setErrorMessage("Sorry, your submission failed. Please try again.");
        });
    }
  };

  return (
    <div>
      {errorMessage ? (
        <div className="_error-inner" role="alert">
          {errorMessage}
        </div>
      ) : null}

      {submitted ? (
        <div className="_form-thank-you" role="status">
          <h3 className="text-xl font-semibold text-ink mb-2">Thank you.</h3>
          <p className="text-sm text-ink-muted leading-relaxed">{thankYouMessage}</p>
        </div>
      ) : (
        <form
          ref={formRef}
          method="POST"
          action="https://nomyx.activehosted.com/proc.php"
          id="_form_5_"
          className="_form _form_5 _inline-form"
          noValidate
          data-styles-version="5"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="u" value="5" />
          <input type="hidden" name="f" value="5" />
          <input type="hidden" name="s" />
          <input type="hidden" name="c" value="0" />
          <input type="hidden" name="m" value="0" />
          <input type="hidden" name="act" value="sub" />
          <input type="hidden" name="v" value="2" />
          <input type="hidden" name="or" value="cc0e6b6d-44f7-4f2e-92b1-19234afcd822" />

          <div className="_form-content">
            {/* Full Name */}
            <div className="_form_element _field_name _full_width">
              <label htmlFor="fullname" className="_form-label">
                Full Name<span className="field-required">*</span>
              </label>
              <div className="_field-wrapper">
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  placeholder="Your full name"
                  required
                />
              </div>
            </div>

            {/* Work Email */}
            <div className="_form_element _field_email _full_width">
              <label htmlFor="email" className="_form-label">
                Work Email<span className="field-required">*</span>
              </label>
              <div className="_field-wrapper">
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            {/* Company / Organization */}
            <div className="_form_element _field_customer_account _full_width">
              <label htmlFor="customer_account" className="_form-label">
                Company / Organization<span className="field-required">*</span>
              </label>
              <div className="_field-wrapper">
                <input
                  type="text"
                  id="customer_account"
                  name="customer_account"
                  placeholder="Your company or organization"
                  required
                />
              </div>
            </div>

            {/* Job Title */}
            <div className="_form_element _field23 _full_width">
              <label htmlFor="field[23]" className="_form-label">
                Job Title
              </label>
              <div className="_field-wrapper">
                <input
                  type="text"
                  id="field[23]"
                  name="field[23]"
                  placeholder="Your job title"
                />
              </div>
            </div>

            {/* Assets Under Management */}
            <div className="_form_element _field20 _full_width">
              <label htmlFor="field[20]" className="_form-label">
                Assets Under Management
              </label>
              <CustomSelect
                id="field[20]"
                name="field[20]"
                label="Assets Under Management"
                options={AUM_OPTIONS}
                value={aum}
                onChange={setAum}
              />
            </div>

            {/* Primary Area of Interest */}
            <div className="_form_element _field21 _full_width">
              <label htmlFor="field[21]" className="_form-label">
                Primary Area of Interest
              </label>
              <CustomSelect
                id="field[21]"
                name="field[21]"
                label="Primary Area of Interest"
                options={INTEREST_OPTIONS}
                value={interest}
                onChange={setInterest}
              />
            </div>

            {/* Tokenization Readiness */}
            <div className="_form_element _field22 _full_width">
              <label htmlFor="field[22]" className="_form-label">
                Tokenization Readiness
              </label>
              <CustomSelect
                id="field[22]"
                name="field[22]"
                label="Tokenization Readiness"
                options={READINESS_OPTIONS}
                value={readiness}
                onChange={setReadiness}
              />
            </div>

            {/* What would you like to discuss? */}
            <div className="_form_element _field15 _full_width">
              <label htmlFor="field[15]" className="_form-label">
                What would you like to discuss?
              </label>
              <div className="_field-wrapper">
                <textarea
                  id="field[15]"
                  name="field[15]"
                  placeholder="Tell us about your assets, workflows, or questions..."
                />
              </div>
            </div>

            {/* Hidden Attribution Fields (24-30) */}
            <div className="_form_element _field24 _full_width">
              <input type="hidden" name="field[24]" defaultValue="" />
            </div>
            <div className="_form_element _field25 _full_width">
              <input type="hidden" name="field[25]" defaultValue="" />
            </div>
            <div className="_form_element _field26 _full_width">
              <input type="hidden" name="field[26]" defaultValue="" />
            </div>
            <div className="_form_element _field27 _full_width">
              <input type="hidden" name="field[27]" defaultValue="" />
            </div>
            <div className="_form_element _field28 _full_width">
              <input type="hidden" name="field[28]" defaultValue="" />
            </div>
            <div className="_form_element _field29 _full_width">
              <input type="hidden" name="field[29]" defaultValue="" />
            </div>
            <div className="_form_element _field30 _full_width">
              <input type="hidden" name="field[30]" defaultValue="" />
            </div>

            {/* ReCAPTCHA */}
            <div className="_form_element _field_captcha _full_width">
              <label htmlFor="g-recaptcha-response" className="_form-label">
                Please verify you are human<span className="field-required">*</span>
              </label>
              <div
                className="g-recaptcha"
                data-sitekey="6LcwIw8TAAAAACP1ysM08EhCgzd6q5JAOUR1a0Go"
              />
            </div>

            {/* Submit Button */}
            <div className="_button-wrapper _full_width">
              <button
                id="_form_5_submit"
                className={`_submit ${isSubmitting ? "processing" : ""}`}
                type="submit"
                disabled={isSubmitting}
              >
                Continue to Scheduling
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
