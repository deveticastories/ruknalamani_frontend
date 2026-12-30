"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { emailUrl, whatsappUrl } from "@/data/contact";
import { FileDropzone } from "./FileDropzone";
import { FormField, inputStyles, labelStyles } from "./FormField";
import { email, personName, phone, placeName, quantity } from "./rules";

const fieldGrid =
  "mt-4 grid gap-4 sm:grid-cols-2 sm:[&>:first-child]:col-span-2";

function StepTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="border-l-[2.86px] border-red-600 pl-[8.66px] font-ui text-base leading-5 font-bold text-gray-900">
      {children}
    </h3>
  );
}

const nextStep = "mt-6 border-t border-gray-100 pt-5";

const noSubscription = () => () => {};

export function QuoteForm() {
  // False until the page's scripts run. Submitting before then would skip
  // onSubmit, so the button (and the Enter key with it) stays off.
  const ready = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
  const filesId = useId();
  const messageId = useId();
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      // The default, GET, would put personal data in the page address.
      method="post"
      className="mt-[18.5px]"
      onSubmit={(event) => {
        event.preventDefault();
        // TODO: send the form data once the destination is decided, then
        // replace the notice below with a real confirmation.
        setSubmitted(true);
      }}
    >
      <StepTitle>1. Contact Information</StepTitle>
      <div className={fieldGrid}>
        <FormField
          label="Company Name"
          name="company"
          placeholder="E.g., Al Amani Marine Co"
          autoComplete="organization"
          required
        />
        <FormField
          label="Contact Person"
          name="person"
          placeholder="E.g., John Doe"
          autoComplete="name"
          {...personName}
          required
        />
        <FormField
          label="Country"
          name="country"
          placeholder="E.g., UAE, Kenya, Saudi Arabia"
          autoComplete="country-name"
          {...placeName}
          required
        />
        <FormField
          label="Email Address"
          name="email"
          type="email"
          placeholder="email@company.com"
          autoComplete="email"
          {...email}
          required
        />
        <FormField
          label="Phone Number (with Code)"
          name="phone"
          type="tel"
          placeholder="E.g., +971 56 123 4567"
          autoComplete="tel"
          {...phone}
          required
        />
      </div>

      <div className={nextStep}>
        <StepTitle>2. Part Specifications</StepTitle>
        <div className={fieldGrid}>
          <FormField
            label="Brand"
            name="brand"
            placeholder="E.g., ZF Marine, MAN, BPW"
            required
          />
          <FormField
            label="Model Name / Year"
            name="model"
            placeholder="E.g., TGX 2021, D13 engine"
          />
          <FormField
            label="Engine Model / Serial No"
            name="engine"
            placeholder="E.g., MTU 16V4000"
          />
          <FormField
            label="Part Number(s)"
            name="partNumbers"
            placeholder="E.g., 0501 216 285"
          />
          <FormField
            label="Required Quantity"
            name="quantity"
            defaultValue={1}
            {...quantity}
            // Typing replaces the 1 instead of adding to it.
            onFocus={(event) => event.currentTarget.select()}
            required
          />
        </div>
      </div>

      <div className={nextStep}>
        <StepTitle>3. Documents &amp; Additional Details</StepTitle>
        <label
          htmlFor={filesId}
          className={`mt-4 mb-1.5 ${labelStyles}`}
        >
          Upload RFQ File / Parts List
        </label>
        <FileDropzone id={filesId} name="files" />
        <label
          htmlFor={messageId}
          className={`mt-4 mb-1.5 ${labelStyles}`}
        >
          Additional Message / Sourcing Instructions
        </label>
        <textarea
          id={messageId}
          name="message"
          maxLength={2000}
          placeholder="Specify shipping terms, custom configurations, or additional requirements here..."
          className={`block h-28 resize-y py-2.5 ${inputStyles}`}
        />
      </div>

      <button
        type="submit"
        disabled={!ready}
        className="mt-[28.6px] h-12 w-full cursor-pointer rounded-[8.58px] bg-red-600 font-heading text-base font-bold text-white shadow-md shadow-red-600/25 transition-colors hover:bg-red-700"
      >
        Submit Request for Quote
      </button>

      <noscript>
        <p className="mt-4 text-sm leading-5 text-gray-700">
          This form needs JavaScript. Please email us at{" "}
          <a href={emailUrl} className="text-red-600 underline">
            {emailUrl.replace("mailto:", "")}
          </a>
          .
        </p>
      </noscript>

      <p role="status" className="text-sm leading-5 text-gray-700">
        {submitted && (
          <span className="mt-4 block">
            Your request has not been sent: online requests are not available
            yet. Please contact us by{" "}
            <a href={emailUrl} className="text-red-600 underline">
              email
            </a>{" "}
            or{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 underline"
            >
              WhatsApp
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}
