"use client";

import { buildEnquiryPayload } from "@/lib/forms/payloads";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { PropertyType } from "@/types/property";
import { pageTypeFromPath, trackEvent } from "@/lib/analytics";
import { FormPolicyNotice } from "@/components/legal/FormPolicyNotice";

interface EnquiryFormProps {
  propertyId?: string;
  propertySlug?: string;
  preferredLocation?: string;
  propertyType?: PropertyType | "Any";
  onSuccess?: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  preferredLocation: string;
  propertyType: string;
  budget: string;
  message: string;
  propertyId?: string;
  propertySlug?: string;
  honeypot?: string;
}

export function EnquiryForm({
  propertyId,
  propertySlug,
  preferredLocation = "",
  propertyType = "Any",
  onSuccess,
}: EnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [serverErrors, setServerErrors] = useState<Record<string, string[]>>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [locationOptions, setLocationOptions] = useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/locations")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !data?.success) return;
        const options = (data.locations as { name: string }[]).map((loc) => ({
          value: loc.name,
          label: loc.name,
        }));
        setLocationOptions([...options, { value: "Other Locations", label: "Other Locations" }]);
      })
      .catch(() => {
        // Silent — the Select simply shows the placeholder if this fails.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      preferredLocation,
      propertyType,
      budget: "",
      propertyId,
      propertySlug,
      honeypot: "",
    },
  });

  const clearFieldError = (fieldName: string) => {
    if (serverErrors[fieldName]) {
      setServerErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }
  };

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setServerErrors({});

    try {
      const currentPath = typeof window !== "undefined" ? window.location.pathname : "";
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildEnquiryPayload(values, { path: currentPath, propertyId, propertySlug })),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.fields && typeof data.fields === "object") {
          setServerErrors(data.fields);
          // An error on a field this form does not show would leave the user with nothing highlighted.
          const shown = ["name","fullName","phone","email","preferredLocation","propertyType","budget","message"];
          if (!Object.keys(data.fields).some((k) => shown.includes(k))) {
            throw new Error("We could not send your request. Please try again, or contact us on WhatsApp or by phone.");
          }
        }
        throw new Error(data.error || "Submission failed. Please check the fields below.");
      }

      setConfirmedRef(data.referenceNumber || "RDE-ENQ-CONFIRMED");
      // Non-personal properties only: page type and property slug.
      trackEvent(propertySlug ? "property_inquiry_submit" : "contact_form_submit", {
        page_type: pageTypeFromPath(currentPath),
        ...(propertySlug ? { property: propertySlug } : {}),
      });
      reset();
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    } catch (err) {
      // Server messages are shown as sent; network or JSON-parse failures get a plain message.
      const errorMessage =
        err instanceof Error && !(err instanceof TypeError) && !(err instanceof SyntaxError)
          ? err.message
          : "We could not send your request. Please try again, or contact us on WhatsApp or by phone.";
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <div className="p-6 bg-[rgba(36,209,127,0.1)] border border-[rgba(36,209,127,0.3)] rounded-2xl text-center space-y-2">
        <div className="w-10 h-10 rounded-full bg-[#24D17F]/20 text-[#10854d] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="font-heading font-semibold text-lg text-[#071A28]">
          Enquiry Submitted Successfully
        </h4>
        <p className="text-xs text-[#536574]">
          Reference ID: <strong className="font-mono text-[#0784C8]">#{confirmedRef}</strong>
        </p>
        <p className="text-xs text-[#536574]">
          Thank you. We have sent a confirmation email to your inbox. A senior Ratiwal land advisor will connect with you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
      {/* Honeypot hidden input field to capture spam bots */}
      <div className="visually-hidden">
        <label htmlFor="honeypot">Do not fill this out if you are human</label>
        <input
          id="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("honeypot")}
        />
      </div>

      <div>
        <Input
          label="Full Name"
          placeholder="e.g. Rajesh Kumar"
          required
          error={serverErrors.name?.[0] || serverErrors.fullName?.[0]}
          {...register("name", {
            onChange: () => {
              clearFieldError("name");
              clearFieldError("fullName");
            },
          })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Input
            label="Phone Number"
            type="tel"
            placeholder="e.g. 9876543210"
            required
            error={serverErrors.phone?.[0]}
            {...register("phone", {
              onChange: () => clearFieldError("phone"),
            })}
          />
        </div>
        <div>
          <Input
            label="Email Address"
            type="email"
            placeholder="e.g. name@domain.com"
            required
            error={serverErrors.email?.[0]}
            {...register("email", {
              onChange: () => clearFieldError("email"),
            })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Select
            label="Preferred Location"
            placeholder={locationOptions.length ? "Select location" : "Loading locations..."}
            options={locationOptions}
            disabled={locationOptions.length === 0}
            error={serverErrors.preferredLocation?.[0]}
            {...register("preferredLocation", {
              onChange: () => clearFieldError("preferredLocation"),
            })}
          />
        </div>
        <div>
          <Select
            label="Property Type"
            options={[
              { value: "Any", label: "Any Plot Type" },
              { value: "Residential Plot", label: "Residential Plot" },
              { value: "Commercial Plot", label: "Commercial Plot" },
            ]}
            error={serverErrors.propertyType?.[0]}
            {...register("propertyType", {
              onChange: () => clearFieldError("propertyType"),
            })}
          />
        </div>
      </div>

      <div>
        <Select
          label="Budget Range"
          placeholder="Select budget segment"
          options={[
            { value: "Under 10 Lakhs", label: "Under 10 Lakhs" },
            { value: "10 Lakhs - 25 Lakhs", label: "10 Lakhs - 25 Lakhs" },
            { value: "25 Lakhs - 50 Lakhs", label: "25 Lakhs - 50 Lakhs" },
            { value: "50 Lakhs - 1 Crore", label: "50 Lakhs - 1 Crore" },
            { value: "Above 1 Crore", label: "Above 1 Crore" },
            { value: "Price on Request", label: "Price on Request" },
          ]}
          error={serverErrors.budget?.[0]}
          {...register("budget", {
            onChange: () => clearFieldError("budget"),
          })}
        />
      </div>

      <div>
        <Textarea
          label="Message"
          placeholder="Please enter your enquiry or investment parameters..."
          error={serverErrors.message?.[0]}
          {...register("message", {
            onChange: () => clearFieldError("message"),
          })}
        />
      </div>

      {submitError && (
        <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800">
          {submitError}
        </p>
      )}

      <FormPolicyNotice kind="enquiry" />

      <Button type="submit" isLoading={isSubmitting} className="w-full">
        Send Enquiry
      </Button>
    </form>
  );
}
export default EnquiryForm;
