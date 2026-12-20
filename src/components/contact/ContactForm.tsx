"use client";

import { useReducedMotion } from "motion/react";
import { type FormEvent, useLayoutEffect, useRef, useState } from "react";
import { sendEnquiry } from "@/app/contact/actions";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/icons";
import {
  budgetOptions,
  MAX_MESSAGE,
  MAX_NAME,
  serviceOptions,
  startOptions,
} from "@/content/contact";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import { Chips, Question } from "./fields";
import { FormBlinds, type BlindsState } from "./FormBlinds";

const EMPTY = { name: "", service: [] as string[], budget: "", when: "", email: "", msg: "" };
type Answers = typeof EMPTY;
type Field = keyof Answers;

const QUESTIONS: Field[] = ["name", "service", "budget", "when", "email", "msg"];
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** What must be filled in before sending, and how to ask for it. */
const REQUIRED: { field: Field; ask: string }[] = [
  { field: "name", ask: "your name" },
  { field: "service", ask: "what you need help with" },
  { field: "email", ask: "an email we can reply to" },
];

const isDone = (answers: Answers, field: Field) => {
  if (field === "service") return answers.service.length > 0;
  if (field === "email") return isEmail(answers.email);
  return answers[field].trim() !== "";
};

function listWords(words: string[]) {
  return words.join(", ").replace(/, ([^,]*)$/, " and $1");
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const rows = useRef<HTMLDivElement>(null);
  const railFill = useRef<HTMLSpanElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [active, setActive] = useState<string | null>(null);
  const [bad, setBad] = useState<Field[]>([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [blinds, setBlinds] = useState<BlindsState>("away");
  const reduced = useReducedMotion();

  const done = QUESTIONS.filter((field) => isDone(answers, field));
  const filled = done.filter((field) => field !== "msg").length;
  const ready = REQUIRED.every(({ field }) => done.includes(field));

  const answer = <F extends Field>(field: F, value: Answers[F]) => {
    if (sending) return;
    const next = { ...answers, [field]: value };
    setAnswers(next);
    setBad((list) => list.filter((f) => f !== field));
    if (REQUIRED.every((r) => isDone(next, r.field))) setError("");
  };

  // The rail fills down to the last answered question
  const lastDone = QUESTIONS.findLastIndex((field) => done.includes(field));
  useLayoutEffect(() => {
    const items = rows.current?.querySelectorAll<HTMLElement>("[data-row]");
    if (!items?.length || !railFill.current) return;
    const first = items[0].offsetTop;
    const span = items[items.length - 1].offsetTop + 20 - first;
    const fill = lastDone < 0 ? 0 : (items[lastDone].offsetTop + 20 - first) / Math.max(1, span);
    railFill.current.style.transform = `scaleY(${Math.min(1, fill).toFixed(3)})`;
  }, [lastDone, sent]);

  const ask = (fields: Field[], message: string) => {
    setBad(fields);
    setError(message);
    form.current
      ?.querySelector<HTMLElement>(`[data-row="${fields[0]}"] :is(input, textarea, button)`)
      ?.focus();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending || blinds === "closing") return;
    const missing = REQUIRED.filter(({ field }) => !done.includes(field));
    if (missing.length) {
      ask(
        missing.map(({ field }) => field),
        `Almost there. We just need ${listWords(missing.map((m) => m.ask))}.`,
      );
      return;
    }
    setBad([]);
    setError("");
    setSending(true);
    const result = await sendEnquiry({ ...answers, website: trap.current?.value ?? "" }).catch(
      () => ({ ok: false, reason: "failed" }) as const, // offline, or the server is down
    );
    setSending(false);
    if (!result.ok) {
      if (result.reason === "email")
        ask(["email"], "That email doesn't look right. Mind checking it?");
      else setError(`That didn't go through. Please try again, or write to ${site.email}.`);
      return;
    }
    setActive(null);
    if (reduced) setSent(true);
    else setBlinds("closing");
  };

  // The blinds have closed over the letter: swap in the thank-you and open them again
  const onClosed = () => {
    setSent(true);
    setBlinds("opening");
    const top = form.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) window.scrollTo({ top: window.scrollY + top - 120, behavior: "smooth" });
  };

  const again = () => {
    setAnswers(EMPTY);
    setSent(false);
    setBlinds("away");
  };

  const question = (field: Field) => ({
    id: field,
    number: QUESTIONS.indexOf(field) + 1,
    active: active === field,
    done: done.includes(field),
    bad: bad.includes(field),
  });
  const input = (field: "name" | "email") => ({
    className: "ct-input",
    name: field,
    value: answers[field],
    "aria-labelledby": `q-${field}`,
    "aria-describedby": cx(`h-${field}`, bad.includes(field) && "contact-error"),
    "aria-invalid": bad.includes(field) || undefined,
  });
  const fieldClass = (base: string, field: Field) =>
    cx(base, done.includes(field) && "is-filled", bad.includes(field) && "is-bad");
  const toggleService = (option: string) =>
    answer(
      "service",
      answers.service.includes(option)
        ? answers.service.filter((s) => s !== option)
        : serviceOptions.filter((s) => s === option || answers.service.includes(s)),
    );

  return (
    <form
      ref={form}
      className={cx("ct-form", ready && "is-ready-send", active && "has-active", sent && "is-sent")}
      noValidate
      method="post" // keeps answers out of the address bar if it is sent before scripts load
      aria-busy={sending}
      onSubmit={onSubmit}
      onFocus={(e) => setActive(e.target.closest<HTMLElement>("[data-row]")?.dataset.row ?? null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
      }}
    >
      <div className="ct-formtop">
        <h2 className="ct-formtitle">Start a project</h2>
        <p className="ct-meter" aria-live="polite">
          <span className="ct-bulbs" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <i key={i} className={i < filled ? "on" : undefined} />
            ))}
          </span>
          <span>{filled} of 5</span>
        </p>
      </div>

      <div className="ct-rows" ref={rows}>
        <span className="ct-rail" aria-hidden="true">
          <span className="ct-railfill" ref={railFill} />
        </span>
        <Question
          {...question("name")}
          question="What should we call you?"
          hint="First name is fine."
        >
          <span className={fieldClass("ct-field", "name")}>
            <input
              {...input("name")}
              type="text"
              placeholder="Your name"
              autoComplete="name"
              maxLength={MAX_NAME}
              onChange={(e) => answer("name", e.target.value)}
            />
            <span className="ct-line" aria-hidden="true" />
          </span>
        </Question>
        <Question
          {...question("service")}
          question="What can we light for you?"
          hint="Pick as many as you like."
        >
          <Chips
            id="service"
            options={serviceOptions}
            picked={answers.service}
            bad={bad.includes("service")}
            onPick={toggleService}
          />
        </Question>
        <Question
          {...question("budget")}
          question="Roughly what budget?"
          hint="A range helps us plan. It is not a promise."
        >
          <Chips
            id="budget"
            options={budgetOptions}
            picked={[answers.budget]}
            onPick={(option) => answer("budget", option)}
          />
        </Question>
        <Question {...question("when")} question="When would you like to start?">
          <Chips
            id="when"
            options={startOptions}
            picked={[answers.when]}
            onPick={(option) => answer("when", option)}
          />
        </Question>
        <Question
          {...question("email")}
          question="Where can we reach you?"
          hint="We reply within two working days."
        >
          <span className={fieldClass("ct-field", "email")}>
            <input
              {...input("email")}
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              onChange={(e) => answer("email", e.target.value)}
            />
            <span className="ct-line" aria-hidden="true" />
          </span>
        </Question>
        <Question
          {...question("msg")}
          question="Anything else we should know?"
          hint="Optional. The awkward brief, the half idea, the deadline."
        >
          <span className={fieldClass("ct-areawrap", "msg")}>
            <textarea
              className="ct-area"
              name="msg"
              rows={3}
              maxLength={MAX_MESSAGE}
              placeholder="Tell us a little about it"
              aria-labelledby="q-msg"
              aria-describedby="h-msg"
              value={answers.msg}
              onChange={(e) => answer("msg", e.target.value)}
            />
            <span className="ct-line" aria-hidden="true" />
          </span>
        </Question>
      </div>

      {/* Bait for bots; people never see or reach it */}
      <div hidden>
        <input
          ref={trap}
          name="website"
          aria-label="Leave this empty"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="ct-error" id="contact-error" role="alert">
        {error}
      </p>
      <div className="ct-submitrow">
        <button type="submit" className="ct-send" aria-disabled={sending}>
          <span className="ct-sendfill" aria-hidden="true" />
          <span>{sending ? "Sending" : "Switch it on"}</span>
          <span className="ct-sendchip" aria-hidden="true">
            <ArrowRight />
          </span>
        </button>
        <p className="ct-small">Nothing here is shared outside the studio.</p>
      </div>

      {sent && <Done answers={answers} onAgain={again} />}
      <FormBlinds state={blinds} onClosed={onClosed} />
    </form>
  );
}

function Done({ answers, onAgain }: { answers: Answers; onAgain: () => void }) {
  const { name, service, budget, when, email } = answers;
  const summary = [
    service.join(", "),
    budget && `around ${budget}`,
    when && `starting ${when.toLowerCase()}`,
  ];
  return (
    // Focus moves here because the send button has just gone
    <div className="ct-done" tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
      <Eyebrow>Message received</Eyebrow>
      <h2 className="ct-donet">
        We&apos;re on it, <span>{name.trim().split(" ")[0]}</span>.
      </h2>
      <p className="ct-donep">
        {`${summary.filter(Boolean).join(", ")}. We'll write to ${email.trim()} within two working days.`}
      </p>
      <button type="button" className="ct-again" onClick={onAgain}>
        Send another
      </button>
    </div>
  );
}
