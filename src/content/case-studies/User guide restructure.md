---
title: User guide restructure
summary: Moved a product user guide from audience-based sections to a process-based structure, enabling partners to find everything in one place and writers to save time by only maintaining one copy of content.
year: 2025
featured: false
draft: false
primary_ability: Information architecture
also_shows:
  - Content strategy
project_type:
  - Migration
related:
  - "[[Understand conditional content visibility]]"
---

## Context

The *[Product 2]* user guide has about 400 articles and serves customers and several types of partners. The original structure was in place before I joined. It grouped content by partner level to control permissions, partly because of what our documentation tool could do at the time.

That worked for customers, who had one section to use. Partners had a harder time. They had to know which partner type they were before they could pick a section, and they were often unsure. They also had to visit three different sections to find all the information they needed.

Several partners told us they didn't want to follow links between pages and that instead they want to see all relevant content in one place. To improve the partner experience based on repeated feedback, we started copying content across sections so partners could see everything in one place. The copies left writers manually maintaining up to three versions of the same article. As Document360 added features for single-sourcing content, we replaced the manual copies with snippets, but the content was still awkward to manage.

## My role

I led the migration from Document360 to Confluence, with Scroll Content Manager and Scroll Sites as add-ons, and redesigned the user guide's hierarchy, labels, and navigation as part of the move.

## Approach and key decisions

### Organize by process

The new guide opens with introductory sections, then follows the order users work in: managing numbers, number features, plans, policies, each unified communications (UC) solution, call centers, and so on.

We also considered matching the product's navigation. We chose a process-based structure because it was closer to how users actually move through the product.

**Before: organized by audience**

```mermaid
flowchart TB
  accTitle: User guide structure before, organized by audience
  accDescr: The user guide split into three audience sections, one for customers and two for partner tiers. Each section held its own copy of the same topics.
  guide[User guide] --> a1[Customer section] --> t1[Manage numbers, own copy]
  guide --> a2[Partner tier A section] --> t2[Manage numbers, own copy]
  guide --> a3[Partner tier B section] --> t3[Manage numbers, own copy]
```

**After: organized by process, one article per topic**

```mermaid
flowchart TB
  accTitle: User guide structure after, organized by process
  accDescr: The user guide has one set of sections in the order users work, from introduction to managing numbers, plans, and UC solutions. Each topic is one article with conditional content for each audience.
  p0[Introduction] --> p1[Manage numbers] --> p2[Plans] --> p3[UC solutions]
```

The diagrams are simplified and show only some of the sections.

### Keep one article for every audience

Each topic and process now has one article. We used conditional content blocks to segment content by audience, so that on the published help site, audiences only saw content relevant to them. This enabled partner-level audiences in the hierarchy to see their content plus relevant customer content in one place. This was new for SMEs and support staff, so I wrote [a short explanation of how it works](<../writing/Understand conditional content visibility.md>).

### Use labels to connect related content

An article can only live in one section, but many topics across sections relate to one another. For example, integrations have their own section, and each integration also applies to certain UC solutions. To connect these topics for users, we labeled each integration with the applicable solutions and used Confluence's "Filter by label" macro to list relevant integration articles on the matching UC solution pages.

The labels helped users find related content and removed a manual maintenance item for writers.

### Temporary tool limit

At first, Scroll Sites could only display macros that filtered by two labels or fewer. Our label structure was designed to be modular so that we could combine multiple labels to filter for the precise content we wanted to include on any given page. To work around the limitation, we added new, temporary labels that combined the labels we wanted to target. I submitted a feature request to support additional labels, and the vendor added it a few months later.  

## Outcome

- SMEs reported fewer tickets, particularly from partners, because everything on a topic was in one place.
- Employees had fewer questions about where content lived.
- Writers no longer kept separate copies of an article for each audience.
- Content creation and updates were faster during releases because we only had to update one place.

## Artifacts

- Before-and-after structure diagrams (above)
- [Understand conditional content visibility](<../writing/Understand conditional content visibility.md>), the overview I wrote for internal staff
