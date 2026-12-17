# Job Board

A job board where **Admins** post **Jobs** and **Users** apply to them.

## Language

**Job**:
A posting created by an **Admin**, with title, description, location, type, remote flag, salary and a company name.
_Avoid_: Listing, vacancy, opening, position

**Application**:
A **User**'s current claim on one **Job**; a User has at most one per Job. Cancelling deletes it, so there is no cancelled status.
_Avoid_: Submission, request

**Applicant**:
A **User** who currently has an **Application** on a given **Job**.
_Avoid_: Candidate

**Admin**:
A role that creates and removes **Jobs** and sees each Job's **Applicants**. An Admin cannot apply, and cannot be created by registering.
_Avoid_: Employer, recruiter, moderator

**User**:
The default role, assigned on registration; browses **Jobs**, applies, and cancels **Applications**.
_Avoid_: Account, member, job seeker

**Profile**:
A **User**'s own page, showing their details and the **Jobs** they have an **Application** on.
_Avoid_: Dashboard, account page
