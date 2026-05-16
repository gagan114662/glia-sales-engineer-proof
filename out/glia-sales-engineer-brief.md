# Glia Sales Engineer Proof

Buyer: Glia
Target role: Senior Sales Engineer
Job route: https://remoteOK.com/remote-jobs/remote-senior-sales-engineer-glia-1131576

## What This Proves

- Financial-services AI conversations can be classified into buyer-relevant handoff paths.
- Every handoff carries compliance controls and a sales-engineer talk track.
- The same demo can be adapted live for banks, credit unions, fraud, treasury, and servicing use cases.

## Demo Cases

### cu-001 - fraud

- Channel: voice
- Segment: credit_union_member
- Route: AI verification plus human fraud specialist
- Score: 61
- Controls: identity_verification, fraud_disclosure, audit_log
- Talk track: Lead with account safety, preserve channel context, and transfer with verified facts.

### bank-014 - urgent_operations

- Channel: chat
- Segment: small_business
- Route: AI triage plus treasury operations handoff
- Score: 47
- Controls: business_identity_check, wire_risk_review, handoff_summary
- Talk track: Quantify urgency, prevent repeated discovery, and give the banker a complete pre-brief.

### cu-032 - hardship

- Channel: sms
- Segment: mortgage_customer
- Route: AI education plus mortgage servicing specialist
- Score: 66
- Controls: no_credit_advice_overclaim, servicing_policy_check, empathetic_language
- Talk track: Offer options language, avoid promises, and route to servicing with hardship context.

## QA

```json
{
  "all_cases_classified": true,
  "all_cases_have_compliance_controls": true,
  "all_cases_have_sales_talk_track": true,
  "channel_count": 3,
  "highest_priority_case": "cu-032"
}
```
