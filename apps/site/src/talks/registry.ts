import type { ComponentType } from "react";
import { App as RubyOnLambda } from "./ruby-on-lambda/App";
import { App as TemporalPythonDurableExecution } from "./temporal-python-durable-execution/App";
import { App as RebuildTheSoftwareStack } from "./rebuild-the-software-stack/App";

export type TalkEntry = {
  slug: string;
  title: string;
  event?: string;
  summary: string;
} & (
  | { component: ComponentType; href?: never }
  /** A plain-HTML deck published as-is (see STATIC_DECKS in vite.config.ts). */
  | { href: string; component?: never }
);

/** Talks listed on the site index. Add a row here when scaffolding a new deck. */
export const talks: TalkEntry[] = [
  {
    slug: "agentpack",
    title: "agentpack: one place for all my coding agents",
    event: "DevFest 2026",
    summary:
      "Seven coding CLIs, their logins and MCP sprawl, packages installed once for every agent, sign-in, topology and offline demos, and fifteen more features.",
    href: "/decks/devfest/agentpack/",
  },
  {
    slug: "rebuild-the-software-stack",
    title: "What if we rebuilt the software stack?",
    event: "DevFest 2026",
    summary:
      "A year of building with coding agents: a GPU Lisp compiler, an overnight OCaml-to-Rust port, AppKit in TypeScript. If implementation stops being the hard part, which inherited layers are still worth their cost?",
    component: RebuildTheSoftwareStack,
  },
  {
    slug: "ruby-on-lambda",
    title: "Running Ruby apps on AWS Lambda",
    event: "RubyZG · 22 October 2026",
    summary: "Follow a small Ruby API through Lambda, the Rack bridge, application infrastructure and an ahead-of-time compiler experiment.",
    component: RubyOnLambda,
  },
  {
    slug: "temporal-python-durable-execution",
    title: "Durable Python: from running custom SQS workers and Celery to Temporal",
    // Date: https://www.meetup.com/python-hrvatska/events/316481848/
    event: "Python Zagreb · 15 September 2026",
    summary:
      "Start from a cron-based 14-day trial, then show what the same feature looks like when a process can survive a restart without losing its place.",
    component: TemporalPythonDurableExecution,
  },
];

export function talkBySlug(slug: string): TalkEntry | undefined {
  return talks.find((talk) => talk.slug === slug);
}
