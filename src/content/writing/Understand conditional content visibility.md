---
title: Understand conditional content visibility
summary: Reference resource for internal staff to understand a new content structure and which audiences could see which content.
featured: false
draft: true
document_type:
  - Overview
audience:
  - Internal staff
  - Writers
  - SMEs
year: 2025
problem_solved: We restructured our content after migrating from Document360 to Confluence with Scroll Content Manager. Previously we had content hierarchies based on audience. After migrating, we used a process-based structure to align with user expectations. We had tools to keep all relevant audience content in one place but make it conditional based on who was allowed to see what. This required some relearning of content structure for SMEs and customer support.
constraints: []
what_to_notice: "How the page supports people through a change: it explains the new structure to staff used to the old structure, sets expectations for what each audience can see, and shows how we used the tools available to improve the user experience."
related_case_study: "[[User guide restructure]]"
pdf:
---
## Summary

We can use conditional content blocks to only display content within that block to specific audiences in the *[Product 2]* User Guide.

Our audiences are:

- employees
- *[partner tier A]*
- *[partner tier B]*
- *[partner tier C]*
- customers

## How it works

You no longer need separate pages for each audience. One page can serve all audiences and visibility is controlled by page labels and conditional blocks.

- **Page-level visibility:** Look at the label at the **bottom of the page**. This tells you the default audience (such as “Customer”).
- **Block-level visibility:** Some sections have labeled content blocks. Look at the **label at the top of the block** to know who it’s visible to.
- **Inheritance:** Just like in *[Product 2]*:
    - Employees can see everything
    - *[Partner tier A]* can see their own + *[partner tier B]* + *[partner tier C]* + customer content
    - *[Partner tier B]* can see their own + *[partner tier C]* + customer content
    - *[Partner tier C]* can see their own + customer content
    - Customers only see customer content

**Example:**

![An example article with four conditional content blocks labeled employee, Partner tier A, Partner tier B, and Partner tier C at the top of each block, and a Customer label at the bottom of the page. Callouts beside each label list who can see that content.](images/understand-conditional-content-visibility-02-example-article-tiers.png)
