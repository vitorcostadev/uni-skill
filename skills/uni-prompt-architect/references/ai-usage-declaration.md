# Reference: Academic AI Usage Declaration Template

Use this template when a student needs to disclose AI use for a graded course activity, lab, project, or capstone (TCC). Match the headings and prose to the user's chat language.

## Structured Declaration Table

```markdown
## AI Usage Declaration

- **Course / Activity**: [COURSE NAME AND ASSIGNMENT ID]
- **Student(s)**: [FULL NAME(S)]
- **Date**: [YYYY-MM-DD]

| AI Tool & Model | Stage of Work | Purpose of Use | Key Prompts / Strategy Used | Human Validation & Modifications |
| :--- | :--- | :--- | :--- | :--- |
| [e.g., Gemini / ChatGPT / Cursor] | [e.g., Requirements / Architecture / Testing / Review] | [e.g., Challenge edge cases in my user stories] | [Brief summary of prompt constraints used] | [What I verified, ran locally, corrected, or rejected] |

### Authorship and Integrity Statement
Generative AI was used solely as a technical support and review tool within the boundaries permitted by the course. All design decisions, final code/text integration, local execution, testing, and factual verification were performed and validated by the author(s), who take full responsibility for the submitted work.
```

## Guidance for Filling the Declaration

- Keep entries factual and specific. For example, write "Used Cursor to generate boundary unit tests for `OrderService`; manually fixed 2 tautological assertions and verified all 14 tests with `./mvnw test`" instead of "Used AI to help with code".
- Note which AI suggestions you **rejected or corrected** so the declaration shows how you reviewed its output.
- Remind the student to always check their professor's or university's specific policy before submitting.
