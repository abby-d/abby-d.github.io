---
title: Manage reusable content in Document360
summary: Standards for when to use tags, variables, snippets, and glossary terms in Document360, written for SMEs and future writers when I was the company's first technical writer.
featured: false
draft: true
document_type:
  - Style guide
audience:
  - SMEs
  - Writers
year: 2023
problem_solved: I was the company's first technical writer, and there were no content standards yet. This page recorded the standards I was already following so future writers could pick them up. It also showed authoring SMEs how to use reusable content in a way that fits those standards.
constraints:
  - Written in 2023, when the product and our processes changed often.
  - SMEs couldn't create reusable content themselves, so the page explains why requests go through the Knowledge Management team (me).
  - The "added over time" lines are intentional. They cued readers to check back as things changed.
what_to_notice: Each type of reusable content has clear criteria for when to use it and when not to, so writers and SMEs can decide without asking. Together, they support a content process that stays consistent as more people contribute.
related_case_study:
pdf:
---

## Summary

Reusable content in Document360 makes maintaining content faster and easier, and gives greater control over standardization. Reusable content includes tags, variables (short-form text), snippets (long-form text), and glossary definitions.

## Manage reusable content 

If authors (SME roles) need a new piece of reusable content, they cannot add it themselves. They must ask the Knowledge Management team to create it for them. This is to ensure that all reusable content follows a standard set of guidelines (outlined below) and supports quality and consistency across all documentation.

### Tags

Tags provide an additional layer of categorization that groups content across categories to help users find related information. Tags must strike a balance between being broad enough to apply to multiple articles and specific enough to gather relevant related content across hierarchies.

**Note**: Ignore the options provided by the tag auto-suggestions at time of publishing. These suggestions are usually too specific to the article to be useful across multiple pages.

#### What should be a tag
- **Process names** that are not standalone pages or categories. 
  Example: `manage-numbers` is a process that applies to actions across pages and categories.
- **Product names** - such as `Microsoft Teams`, `Zoom Phone`, `Webex Calling`.
- **Configuration types** - such as options for Microsoft Teams: `Direct Routing`, `Operator Connect`.

#### What should not be a tag

- Anything that is specific to one article or would only return one or two articles.
- Anything that would return hundreds of articles.
- Category names - If an article has a category, don't reuse the category name as a tag.
- Alternative search terms - don't use tags as a catch-all for alternative search terms.

#### Tagging best practices

- **Use tags consistently** to ensure that all relevant content is returned when searching by a specific tag.
- **Consider the user perspective**: What are they likely to be searching for? What tags will help them find the information they need? 
- **Avoid over-tagging**: Avoid using too many tags for each article, as this can make it difficult for users to find the information they need. Instead, use a small number of relevant, specific tags that accurately describe the content or context of the article.

Learn how to [add tags](https://docs.document360.com/docs/article-tags).

### Variables

Variables are short-form content (example: `{{variable.Support email}}`) that allows the content to be changed or updated at any time across every location that variable is used. Variables can be used inline.

Variables are preferable over the find-and-replace functionality. Find-and-replace can inadvertently change information you didn't intend.

#### What should be a variable

- Things that are likely to change over time
    - team names
    - beta product or feature names 
    - contact information (emails, chat links, phone numbers), especially for support

Additional criteria for variables will be added over time as patterns emerge.

#### What should not be a variable

- Text that is only reused once or twice on the same page or on up to two pages. This prevents unnecessary maintenance overhead.

Learn how to [add variables](https://docs.document360.com/docs/variables).

### Snippets

Snippets are long-form content (such as a set of steps or standard wording) that allows the content to be changed or updated at any time across every location where that snippet is used. Snippets are their own "blocks" of content and cannot be used inline.

#### What should be a snippet

- Anything that you find yourself copying and pasting into **multiple** articles
- Text that is reused often and updated over time, such as disclaimers

Additional criteria for snippets will be added over time as patterns emerge.

#### What should not be a snippet

- Anything you copy and paste multiple times in the **same** article. Instead, state it once and link to or point users to the relevant section where the content is. 
- Text that is only reused once or twice.

Learn how to [add snippets](https://docs.document360.com/docs/snippets).

### Glossary

Glossary terms automatically display with an underline and display a tool-tip definition when hovered over with the cursor. 

#### What should be a glossary term

- Industry-specific acronyms, such as LOA, CSR, FOC, CNAM, and PSTN.
- Industry-specific terms, such as provision, dynamic or nomadic (in relation to emergency services), static emergency services, etc.

#### What should not be a glossary term

These terms should be written out each time:

- Terms with multiple common meanings. Example: LSP can mean **Losing** Service Provider or **Local** Service Provider.
- Terms that are not industry standard. 

Learn how to [add glossary terms](https://docs.document360.com/docs/adding-glossary-term).
