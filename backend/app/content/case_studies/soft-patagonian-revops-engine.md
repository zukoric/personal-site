---
slug: soft-patagonian-revops-engine
title: "RevOps Automation Engine — Soft Patagonian Water Conditioning"
summary: "Built an end-to-end RevOps automation system covering lead alerting, quoting, invoicing, scheduling, and post-install registration for a water filtration company."
tags: ["Automation", "n8n", "Zapier", "Airtable", "Apify", "Playwright", "QuickBooks API"]
company: "Soft Patagonian Water Conditioning"
date_range: "February 2024 – December 2025"
---

## Overview

Built the end-to-end RevOps automation system for Soft Patagonian, a water filtration company in San Jose — covering everything from inbound lead alerting through quoting, invoicing, scheduling, and post-install registration.

## What It Covered

- Automated alerting on new inbound leads
- Automated quote generation/delivery
- Invoice creation via QuickBooks, feeding customer records into the database
- Automated registration of customer water-treatment valves on Wripli — a third-party service with no public API — using a headless browser (Playwright) hosted on Apify
- Job scheduling: coordinated via Google Calendar, with SMS (via Twilio) sent to the assigned plumber, who has to reply to confirm the job
- Lead-engagement signal detection: when a lead opens their quote 3+ times (a high-interest signal), automatically SMS's the business owner to prompt outreach — offering a free consultation and/or an installation discount

## Key Technical Decisions

- Orchestrated the automated workflows using n8n and Zapier
- Zapier's built-in QuickBooks (Intuit) integration was polling-based and too laggy for real-time triggers, so built custom webhooks directly against the Intuit Developer account instead
- Added a secondary reconciliation workflow that uses the polling mechanism as a fallback safety net, to catch any events the webhooks missed
- Chose Quotient as the quoting tool for its visual, detailed quote-building
- Used Airtable as the database — friendly enough for non-technical staff, while still relational
- Built a headless Playwright automation (via Apify) to work around Wripli having no public API

## Impact

- Faster quote turnaround improved lead engagement; leads stopped falling through the cracks
- Valve registration dropped from 10–20 minutes of manual work per customer to automated
- Real-time QuickBooks triggers (instead of laggy default polling) made downstream automations more responsive, with the reconciliation workflow as a safety net against missed events
- Automated scheduling/confirmation cut down manual coordination with plumbers
- Signal-based outreach on quote opens surfaced high-intent leads for proactive follow-up
