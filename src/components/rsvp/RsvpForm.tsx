"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  PartyPopper,
  RotateCcw,
} from "lucide-react";
import {
  ChalkChampagne,
  ChalkCheckCircleIcon,
  ChalkRays,
  ChalkSmiley,
} from "@/components/doodles/SketchDoodles";
import { EVENT_CONFIG } from "@/data/event";
import type { RsvpApiResponse } from "@/types/rsvp";

interface FormState {
  fullName: string;
  attendance: "yes" | "no";
  notes: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  attendance: "yes",
  notes: "",
};

function createSubmissionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function RsvpForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  // Synchronous lock to prevent double-clicks firing two requests before state updates
  const isSubmittingRef = useRef(false);
  const submissionIdRef = useRef<string>("");

  const isNoteRequired = form.attendance === "no";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmittingRef.current || submitting) {
      return;
    }

    const trimmedName = form.fullName.trim();
    const trimmedNotes = form.notes.trim();
    const clientErrors: Record<string, string[]> = {};

    if (trimmedName.length < 2) {
      clientErrors.fullName = ["Please enter your name (at least 2 characters)."];
    }

    if (form.attendance === "no" && trimmedNotes.length < 3) {
      clientErrors.notes = [
        "Please leave a note explaining why you can't make it.",
      ];
    }

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setErrorMessage("Please check the highlighted fields and try again.");
      return;
    }

    isSubmittingRef.current = true;
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    if (!submissionIdRef.current) {
      submissionIdRef.current = createSubmissionId();
    }

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          attendance: form.attendance,
          notes: trimmedNotes,
          submissionId: submissionIdRef.current,
        }),
      });

      const data = (await response.json()) as RsvpApiResponse;

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.message || "Could not submit your RSVP. Please try again.",
        );
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        return;
      }

      setSubmittedData({
        fullName: trimmedName,
        attendance: form.attendance,
        notes: trimmedNotes,
      });
      submissionIdRef.current = "";
    } catch {
      setErrorMessage(
        "Connection issue while sending your RSVP. Please check your internet and try again.",
      );
    } finally {
      isSubmittingRef.current = false;
      setSubmitting(false);
    }
  }

  function handleReset() {
    submissionIdRef.current = "";
    isSubmittingRef.current = false;
    setSubmittedData(null);
    setErrorMessage(null);
    setFieldErrors({});
    setForm(INITIAL_FORM);
  }

  if (submittedData) {
    const isAttending = submittedData.attendance === "yes";

    return (
      <div className="chalk-box chalk-box-sun rounded-[32px] p-7 text-center sm:p-10">
        <div className="mx-auto flex max-w-lg flex-col items-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <ChalkRays className="h-7 w-7 rotate-180 text-sun-deep" />
            <span
              className={`chalk-pill px-4 py-1.5 font-display text-sm font-extrabold text-ink ${
                isAttending ? "chalk-pill-sun" : "chalk-pill-sky"
              }`}
            >
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
              <span className="chalk-body">RSVP Confirmed!</span>
            </span>
            <ChalkRays className="h-7 w-7 text-sun-deep" />
          </div>

          {isAttending ? (
            <ChalkChampagne className="my-2 h-28 w-24" />
          ) : (
            <ChalkSmiley className="my-3 h-14 w-14 text-sun-deep" />
          )}

          <h3 className="chalk-text font-display text-3xl font-extrabold text-ink sm:text-4xl">
            {isAttending
              ? `Yay! See you there, ${submittedData.fullName}!`
              : `Thank you for letting us know, ${submittedData.fullName}!`}
          </h3>

          <p className="chalk-body mt-2 font-display text-base italic text-ink/85 sm:text-lg">
            {isAttending
              ? `Get your coziest pajamas and gift exchange ready for ${EVENT_CONFIG.dateLabel} at ${EVENT_CONFIG.placeLabel}!`
              : "We'll miss you at the party — thank you for sending your note!"}
          </p>

          <div className="mt-6 w-full rounded-2xl border-2 border-dashed border-ink-stroke/40 bg-paper p-4 text-left font-display text-sm text-ink">
            <div className="space-y-1.5">
              <p className="chalk-body">
                <span className="font-bold text-ink-muted">Name:</span>{" "}
                {submittedData.fullName}
              </p>
              <p className="chalk-body">
                <span className="font-bold text-ink-muted">Status:</span>{" "}
                {isAttending ? "Attending" : "Not Attending"}
              </p>
              {submittedData.notes && (
                <p className="chalk-body">
                  <span className="font-bold text-ink-muted">Notes:</span>{" "}
                  {submittedData.notes}
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#gift-exchange"
              className="chalk-btn chalk-btn-secondary px-6 py-3"
            >
              <span className="chalk-body">Check Gift Criteria</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="chalk-btn chalk-btn-primary px-6 py-3"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="chalk-body">Submit Another RSVP</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chalk-box rounded-[32px] p-6 sm:p-10">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border-2 border-blush bg-blush-soft/75 p-4 font-display text-sm font-semibold text-ink"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-blush" />
            <p className="chalk-body">{errorMessage}</p>
          </div>
        )}

        {/* Attendance Toggle */}
        <div>
          <label className="chalk-body mb-2.5 block font-display text-base font-extrabold text-ink">
            Will you be joining the party? <span className="text-blush">*</span>
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                setForm((prev) => ({ ...prev, attendance: "yes" }));
                setFieldErrors((prev) => ({ ...prev, notes: [] }));
              }}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-display transition-all disabled:pointer-events-none disabled:opacity-60 ${
                form.attendance === "yes"
                  ? "-rotate-[0.4deg] border-[#cfa02f] bg-sun-soft/85 shadow-xs"
                  : "border-ink-stroke/45 bg-paper hover:border-ink-stroke"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                  form.attendance === "yes"
                    ? "border-[#cfa02f] bg-sun text-ink"
                    : "border-ink-stroke/40 bg-paper text-ink-muted"
                }`}
              >
                <PartyPopper className="h-4 w-4" />
              </div>
              <div>
                <div className="chalk-body text-base font-extrabold text-ink">
                  Yes, Count Me In!
                </div>
                <div className="chalk-body text-xs italic text-ink-muted">
                  Ready for pajamas &amp; gift exchange!
                </div>
              </div>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => setForm((prev) => ({ ...prev, attendance: "no" }))}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left font-display transition-all disabled:pointer-events-none disabled:opacity-60 ${
                form.attendance === "no"
                  ? "rotate-[0.4deg] border-blush bg-blush-soft/75 shadow-xs"
                  : "border-ink-stroke/45 bg-paper hover:border-ink-stroke"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                  form.attendance === "no"
                    ? "border-blush bg-blush/30 text-ink"
                    : "border-ink-stroke/40 bg-paper text-ink-muted"
                }`}
              >
                <ChalkSmiley className="h-5 w-5 text-ink" />
              </div>
              <div>
                <div className="chalk-body text-base font-extrabold text-ink">
                  Sorry, Can&apos;t Make It
                </div>
                <div className="chalk-body text-xs italic text-ink-muted">
                  Please leave a short note below
                </div>
              </div>
            </button>
          </div>
          {fieldErrors.attendance?.[0] && (
            <p className="mt-1 font-display text-xs font-semibold text-blush">
              {fieldErrors.attendance[0]}
            </p>
          )}
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="rsvp-fullName"
            className="chalk-body mb-1.5 block font-display text-sm font-extrabold text-ink"
          >
            Your Name <span className="text-blush">*</span>
          </label>
          <input
            id="rsvp-fullName"
            type="text"
            required
            disabled={submitting}
            placeholder="e.g. Nadia Pratama"
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (fieldErrors.fullName?.length) {
                setFieldErrors((prev) => ({ ...prev, fullName: [] }));
              }
            }}
            className="chalk-input disabled:opacity-60"
          />
          {fieldErrors.fullName?.[0] && (
            <p className="mt-1 font-display text-xs font-semibold text-blush">
              {fieldErrors.fullName[0]}
            </p>
          )}
        </div>

        {/* Notes (required when not attending) */}
        <div>
          <label
            htmlFor="rsvp-notes"
            className="chalk-body mb-1.5 block font-display text-sm font-extrabold text-ink"
          >
            Notes{" "}
            {isNoteRequired ? (
              <span className="text-blush">
                * (required if you can&apos;t attend)
              </span>
            ) : (
              <span className="font-normal italic text-ink-muted">
                (optional)
              </span>
            )}
          </label>
          <textarea
            id="rsvp-notes"
            rows={3}
            required={isNoteRequired}
            disabled={submitting}
            placeholder={
              isNoteRequired
                ? "Please let us know why you can't make it..."
                : "Dietary notes, wishes for the team, or anything you'd like to share..."
            }
            value={form.notes}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, notes: e.target.value }));
              if (fieldErrors.notes?.length) {
                setFieldErrors((prev) => ({ ...prev, notes: [] }));
              }
            }}
            className="chalk-input resize-none disabled:opacity-60"
          />
          {fieldErrors.notes?.[0] && (
            <p className="mt-1 font-display text-xs font-semibold text-blush">
              {fieldErrors.notes[0]}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="chalk-btn chalk-btn-primary w-full min-w-[240px] px-8 py-3.5 text-base sm:w-auto sm:text-lg"
          >
            {submitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="chalk-body">Submitting RSVP...</span>
              </>
            ) : (
              <>
                <ChalkCheckCircleIcon className="h-5 w-5" />
                <span className="chalk-body">Submit RSVP!</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
