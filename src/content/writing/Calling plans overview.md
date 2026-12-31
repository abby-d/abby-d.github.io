---
title: Calling plans overview
summary: Overview article on calling plan types and how each affects ordering and billing, with conditional content for partners and internal staff.
featured: true
draft: false
document_type:
  - Overview
audience:
  - Partner tier B
  - Internal staff
year: 2026
problem_solved: Partners had difficulty understanding calling plan types and nuances between them and how they related to other features within the product. I worked with an SME to detail the two calling plan types to ensure partners had the information they needed to determine which type they wanted to use. SMEs reported smoother onboarding processes with partners as a result.
constraints: []
what_to_notice: Decision-first information structure, conditional content in context.
related_case_study:
pdf:
---
## Summary

Calling plans define how outbound calling capacity is packaged, displayed, ordered, and billed in *[Product 2]*.

*[Partner tier B]* can use *[Company 2]*-supported calling plans or configure how the available plans display to your customers.

Use this article to understand the available calling plan types and how each plan affects ordering and billing.

## Before you begin

Before configuring calling plans, decide how you sell voice services to your customers:

- **Shared-capacity model:** Use *[Plan Type 1]* when concurrent outbound call capacity should be shared across numbers on the plan.
- **Per-user or per-number model:** Use *[Plan Type 2]* when each assigned number should have its own voice plan.

Your selection affects the number of concurrent outbound calls your customers can make and how plans display during ordering and *[notification type]*.

## Calling plan types

*[Product 2]* supports two calling plan types: ***[Plan Type 1]*** and ***[Plan Type 2]***. *[Business rule redacted.]*

|                                                              | *[Plan Type 1]* | *[Plan Type 2]*                            |
| ------------------------------------------------------------ | --------------- | ------------------------------------------ |
| *[Assignment behavior]*                                      | ❌               | ✅                                          |
| Better for low call volume or lower simultaneous call volume | ✅               | ❌                                          |
| Better for high call volume or high concurrent call volume   | ❌               | ✅                                          |
| Common billing model                                         | Shared capacity | Individual per-user or per-number capacity |

### *[Plan Type 1]*

A *[Plan Type 1 segment]* determines how many outbound calls can be made at the same time. *[Plan Type 1]* are shared across all numbers associated with the plan.

**Example:** If you have 10 *[Plan Type 1]* with 100 numbers, you can make a maximum of 10 simultaneous outbound calls using any combination of those 100 numbers.

*[Plan Type 1]* are ideal for customers with lower overall call volume or fewer simultaneous outbound calls.

#### Requirements

*[Business rule redacted.]* If you select *[Plan Type 1]*, you or your customer should monitor [CDRs](#) or the [*\[Usage Reports\]*](#) to make sure the customer is not reaching the available concurrent call limit.

#### Ordering additional *[Plan Type 1]*

*[Plan Type 1]* require manual monitoring through reporting and should be updated as needed. You can order additional *[Plan Type 1]* by themselves or when ordering new numbers for a site.

To determine whether you need to increase *[Plan Type 1]*, use [CDRs](#) or the [*\[Usage Reports\]*](#) feature to review concurrent call usage. If usage is approaching the *[Plan Type 1]* limit, consider increasing the number of *[Plan Type 1]*.

> [!variant-employee] Employee
> > [!employees-only] Employees only
> > <span style="color:red">DO NOT SHARE WITH CUSTOMERS</span>; this is internal technical knowledge only.
> >
> > - *[Proprietary information piece 1]*
> > - *[Proprietary information piece 2]*

### *[Plan Type 2]*

A *[Plan Type 2]* calling plan is added to a number when:

- *[Condition 1.]*
- *[Condition 2.]*

#### Requirements

*[Plan Type 2]* is used when each assigned phone number should have its own dedicated voice plan. Confirm any additional eligibility or configuration requirements with your account team.

#### How *[Plan Type 2]* works

*[Plan Type 2]* uses a 1:1 relationship between the number and the calling plan. Each assigned phone number has its own dedicated plan, instead of sharing capacity across multiple numbers. This helps prevent simultaneous-call capacity issues for high-volume customers.

## Can I use both plan types?

*[Where the plan type is set.]* *[How plan types can combine across an account.]* *[Restriction.]*

## Managing calling plans in *[Product 2]*

Use the product catalog to manage calling plan names, descriptions, pricing, and status. Changes made in the product catalog are reflected during the order process and in *[notification type]*.

> [!tip]
> You can include other features and services in your calling plan. Make sure the calling plan price reflects the included services, and then turn off the individual services that are included in your calling plan if you do not want those individual items to appear separately on *[notification type]*.

### *[Notification type]* behavior

*[What the notification setting controls.]* *[What happens when it's off.]* *[Known limitation.]*

*[How to remove an item from the notification type.]*

## Billing impact

> [!variant-partner-b] *[partner tier B]*
> ### How calling plans affect *[partner tier B]* billing
>
> As the *[partner tier B]*, you are charged according to your agreement with *[Company 2]* regardless of which plan your customers choose. You decide how to bill your *[partner tier C]* and customers. You can bill customers more or less than the rate you pay *[Company 2]*, and you can offer different customer-facing price points for different plans. These customer-facing prices do not affect the rate *[Company 2]* charges you.

### How *[partner tier A]* partners are billed

*[Billing frequency and basis.]* *[When billing starts.]* *[What triggers billing.]*

For more information about invoices, contact your partner billing team.

### How partners bill customers

Configuring calling plans is important for billing customers correctly and for controlling how calling plans display to customers during ordering. Select the plan type that fits the model you sell:

- **Shared-capacity model:** *[Plan Type 1]*.
- **Individual or per-user model:** *[Plan Type 2]*.


### What if I do not want to set a price for my calling plan?

At minimum, you must select the correct plan type according to your business model.

You don't have to set or maintain accurate pricing in *[Product 2]* if you are managing this in your own system. We strongly encourage you to support a billing method in your system for the selected calling plan type.

*[Workaround to hide the price.]* *[What it changes and what customers can still do.]*

> [!variant-employee] Employee
> > [!employees-only] Employees only
> > *[Proprietary information piece 3]*
> >
> > *[Proprietary information piece 4]*

## Frequently asked questions

> [!faq]+ Can I add additional calling plan types?
> *[Business rule redacted.]* *[Business rule explanation.]*
>
> *[Business rule alternative.]*

> [!faq]+ Which plan should I choose?
> - ***[Plan Type 1]*** for customers who use a shared-capacity model and have lower concurrent outbound call volume.
> - ***[Plan Type 2]*** for customers who need individual per-number capacity or have higher call volume.

## Additional information

- [Enable calling plans](#)
- [*\[Partner name\]* calling plans](#)
