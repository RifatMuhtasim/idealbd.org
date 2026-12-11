# Task: Build an Application Management Interface (Application List + Application Profile)

## 1. Project Context

I want to build an application management interface for **Ideal Kindergarten School (IKS)** within the existing project.

The system already collects student admission applications through the online admission process. Student information, photographs, and optional documents are stored in:

- **Cloudflare D1 (SQLite):** `iks-admissions` database.
- **D1 table:** `applications`.
- **Cloudflare R2 Object Storage:** `iks-admission-media` bucket.
- **Cloudflare Worker:** Existing backend API and R2 media access infrastructure.

Currently, there is no dedicated frontend interface for viewing submitted applications.

I want to build two interconnected webpages:

1. **Application List:** Displays all submitted admission applications in a structured table.
2. **Application Profile:** Displays the complete information, photograph, and uploaded documents of an individual applicant.

The goal is to create a professional, responsive, easy-to-use application management interface.

---

## 2. Important: Inspect the Existing Project Before Implementation

Before writing any code:

1. Explore the existing project structure.
2. Inspect `wrangler.jsonc` to understand the existing D1 and R2 bindings.
3. Inspect the D1 migration files and identify the complete schema of the `applications` table.
4. Inspect the existing Cloudflare Worker API routes, especially:
   - `worker/routes/applications.ts`
   - `worker/routes/media.ts`
5. Understand how application photographs and optional documents are stored in R2.
6. Identify the existing API response structures, authentication mechanisms, and media-serving methods.
7. Review the existing frontend architecture, routing, components, styling, and design system.
8. Review `README.md` and `CHANGES.md` to understand the project's existing conventions and recent changes.

**Critical requirements:**
- Reuse the existing project architecture and infrastructure.
- Do not create a second D1 database or R2 bucket.
- Do not duplicate existing API functionality.
- Do not break or modify the existing admission submission process.
- Do not change unrelated pages or components.
- Do not invent database columns, API endpoints, R2 object keys, or document fields.
- Use the actual database schema and existing Worker implementation as the source of truth.

---

## 3. Page One: Application List

Create a new application list webpage.

Suggested route:

`/applications`

### 3.1 Application Table

Fetch all available application records from the existing `iks-admissions` D1 database, using the `applications` table through the Cloudflare Worker API.

Display the applications in a professional data table.

Suggested columns:

| Column | Information |
|---|---|
| Photo | Student photograph or fallback avatar |
| Reference No. | Application reference number |
| Student Name | Full name of the applicant |
| Class | Applied class |
| Parent's Phone | Contact number |
| Father's Name | Father/guardian name |
| Mother's Name | Mother's name |
| District | Applicant's district |
| Submitted At | Application submission date |
| Action | View Profile button |

Use the actual available database fields. If a suggested field does not exist, do not invent it.

### 3.2 Table Functionality

Implement:

- Fetch and display applications from the database.
- Display the latest applications first.
- Search by student name, reference number, or phone number.
- Filter applications by class.
- Filter applications by submission status, if supported by the database.
- Pagination or efficient loading for large application datasets.
- Loading skeleton while fetching data.
- Empty state when no applications are available.
- Proper error handling when the API fails.
- Refresh functionality.

The table should be responsive. On mobile devices, use a suitable compact layout or horizontally scrollable table without breaking the interface.

### 3.3 Application Navigation

When a viewer clicks an application row or its View Profile action, navigate to the corresponding individual application profile.

Suggested route:

`/applications/:id`

Use the actual unique identifier from the database.

The profile page must load the selected application's information from the backend rather than relying on incomplete information passed through navigation state.

---

## 4. Page Two: Individual Application Profile

Create a dedicated application profile webpage.

Suggested route:

`/applications/:id`

This page should display the complete information associated with the selected application.

Design it like a professional student admission profile.

### 4.1 Profile Header

Display:

- Student photograph.
- Student's full name.
- Application reference number.
- Applied class.
- Application submission date.
- Application status, if available.

Include a Back to Applications button.

### 4.2 Student Information

Display all relevant student information available in the database.

Organize the information into clearly separated sections.

Suggested sections:

**A. Student Information**
- Student name.
- Applied class.
- Other student-related fields available in the database.

**B. Parent / Guardian Information**
- Father's name.
- Mother's name.
- Parent's mobile number.
- Other available guardian information.

**C. Address Information**
- Area.
- District.
- Full address, if available.

**D. Application Information**
- Reference number.
- Submission date.
- Application status.
- Other available application metadata.

Do not omit existing database fields simply because they are not included in the suggested list.

### 4.3 Student Photograph

Display the student's uploaded photograph prominently.

Requirements:

- Load the photograph from the existing private Cloudflare R2 storage through the existing Worker media-serving mechanism.
- Display the original image with the correct aspect ratio.
- Provide a larger preview when the viewer clicks the photograph.
- Provide a Download Image button.
- Download the actual image file with a meaningful filename.
- Handle missing, invalid, or unavailable images gracefully.

The image should not appear stretched, distorted, or cropped unnecessarily.

### 4.4 Uploaded Documents and PDF Files

Display all uploaded documents associated with the application.

This may include:

- NID card.
- Birth certificate.
- Transfer certificate.
- Other uploaded documents supported by the existing application schema.

Requirements:

1. Retrieve document metadata and R2 object keys from the actual application record.
2. Load documents securely through the existing Cloudflare Worker.
3. Allow viewers to preview supported image documents.
4. Allow viewers to preview PDF documents directly within the webpage.
5. Provide a Download button for every document.
6. Download the original file without corrupting its contents.
7. Preserve the original file type and a meaningful filename.
8. Display the document name and file type.
9. Show a friendly message when a document is unavailable.

**Important:** PDFs must be viewable directly in the browser, preferably using an embedded PDF viewer or another suitable approach. Do not force viewers to download a PDF just to read it.

### 4.5 Profile Actions

Provide:

- Back to Applications.
- Download Student Photograph.
- Download Individual Documents.
- Print Profile (optional, if practical).

Ensure that the profile remains readable when printed.

---

## 5. Access Protection: Shared Password Authentication

For the MVP, I want a simple shared-password access mechanism.

**The password is:**

`bestofluck`

All visitors must enter this password before accessing the application list or any individual application profile.

### 5.1 Password Entry Page

Create a professional password-protection screen.

Requirements:

- Show the school branding/logo.
- Display a password input.
- Provide a Show/Hide Password option.
- Provide an Access Applications button.
- Display an appropriate error message when the password is incorrect.
- Support Enter-key submission.
- Prevent access to protected application data before successful authentication.

### 5.2 Authentication Logic

When a visitor submits the password:

1. Validate the password against `bestofluck`.
2. If the password is incorrect, deny access and display an error.
3. If the password is correct, grant access to the application interface.
4. Persist the access permission in browser `localStorage`.
5. On subsequent visits, check the saved access permission.
6. If valid, automatically display the application list without asking for the password again.
7. If access permission is missing or invalid, redirect the visitor to the password entry page.

Use a clearly named localStorage key, such as:

`iks_applications_access`

### 5.3 Protected Routes

The following routes must be protected:

- `/applications`
- `/applications/:id`

Unauthenticated visitors must not be able to access application data by directly entering a URL.

Protect both the application list and individual application profiles.

Provide a Logout / Lock Access action that removes the saved permission and returns the visitor to the password entry screen.

### 5.4 Important Security Consideration

This is an MVP shared-password system, not individual user authentication.

However, **do not rely exclusively on frontend password validation or localStorage for security.**

Anything stored in localStorage can be inspected or modified by a visitor.

Implement the password verification on the Cloudflare Worker as well:

- Store the shared password securely as a Cloudflare Worker secret, not in frontend source code.
- Create an appropriate password verification mechanism.
- Return a short-lived signed access token after successful verification.
- Require this token when requesting application records and private R2 media.
- Validate the token in the Worker before returning application information or files.
- Keep the token in localStorage if persistence across browser sessions is required.
- Handle expired or invalid tokens by redirecting to the password entry page.

Do not expose the shared password, private R2 object keys unnecessarily, or unrestricted media access to the browser.

The frontend's localStorage entry should represent the saved access token/session, not be treated as the actual security boundary.

---

## 6. Backend API and Cloudflare Integration

Reuse the existing Cloudflare Worker and Hono architecture.

First determine whether suitable endpoints already exist.

If new endpoints are required, implement them consistently with the existing API conventions.

Suggested API functionality:

| Endpoint | Purpose |
|---|---|
| `POST /api/applications/auth` | Verify shared password and issue access token |
| `GET /api/applications` | Retrieve application list |
| `GET /api/applications/:id` | Retrieve an individual application profile |
| Existing media endpoint | Securely retrieve or download R2 files |

These are suggested endpoint responsibilities, not mandatory endpoint names. Reuse existing routes where possible.

### Backend requirements

- Query the existing `applications` table.
- Support pagination and search where practical.
- Return only the required application information.
- Retrieve image and document files from the existing private R2 bucket.
- Validate access tokens before returning protected data.
- Set correct HTTP headers for image and PDF previews.
- Set appropriate `Content-Disposition` headers for downloads.
- Handle missing database records and missing R2 objects.
- Validate all user-provided IDs and query parameters.
- Avoid exposing internal server errors or sensitive infrastructure information.

Do not make the R2 bucket public.

---

## 7. UI/UX and Design Requirements

The interface should look like a modern, professional school admission management dashboard.

Follow the existing project's design system.

Important design guidelines:

- Use the existing React + Vite + TypeScript architecture.
- Use the existing Tailwind CSS styling conventions.
- Reuse existing shared UI components.
- Use the existing school logo and brand identity.
- Use Lucide icons where appropriate.
- Maintain consistent typography, spacing, borders, and colors.
- Create a clean, minimal, professional layout.
- Avoid unnecessary animations and visual clutter.
- Ensure excellent readability on desktop, tablet, and mobile.
- Provide clear loading, empty, error, and success states.
- Follow accessibility best practices.

The application list should feel like a modern administrative data dashboard, while the individual profile should feel like a well-organized student information record.

---

## 8. Suggested Frontend Structure

Organize the implementation using reusable components.

A suggested structure:

```text
src/
  applications/
    pages/
      ApplicationAccessPage.tsx
      ApplicationListPage.tsx
      ApplicationProfilePage.tsx

    components/
      ApplicationTable.tsx
      ApplicationTableRow.tsx
      ApplicationSearch.tsx
      ApplicationFilters.tsx
      ApplicationPagination.tsx
      ApplicationProfileHeader.tsx
      StudentInformation.tsx
      ParentInformation.tsx
      AddressInformation.tsx
      ApplicationDocuments.tsx
      ImagePreview.tsx
      PdfViewer.tsx

    hooks/
      useApplicationAccess.ts
      useApplications.ts
      useApplicationProfile.ts

    services/
      applicationsApi.ts

    types/
      application.ts

    utils/
      downloadFile.ts

```

This is a suggested organization. Adapt it to the existing project conventions rather than unnecessarily restructuring the codebase.

---

## 9. Testing and Verification

After implementation, verify the complete workflow.

### Authentication
- Opening `/applications` without authentication redirects to the password page.
- Opening `/applications/:id` without authentication redirects to the password page.
- An incorrect password is rejected.
- The correct password grants access.
- Refreshing the browser preserves valid access.
- Invalid or expired tokens are rejected.
- Logout removes access and protects both routes.

### Application List
- Applications load from the actual D1 database.
- Correct student information appears in the table.
- Search works correctly.
- Class filters work correctly.
- Pagination works correctly.
- Empty and error states work properly.

### Application Profile
- Clicking an application opens the correct profile.
- All available database information is displayed.
- The correct student photograph appears.
- Image preview works.
- Image download works.
- PDF preview works.
- PDF download works.
- Missing files do not break the page.

### Security
- Application endpoints reject unauthenticated requests.
- Media endpoints reject unauthenticated requests.
- The shared password is not included in frontend JavaScript or build assets.
- R2 remains private.
- Changing localStorage manually does not grant access.
- Direct URL access cannot bypass backend authorization.

### Project Quality
- TypeScript compilation passes.
- ESLint passes.
- Production build succeeds.
- Existing admission submission functionality remains unchanged.
- Existing public website and admission pages continue working.

---

## 10. Final Deliverables

Implement the complete feature, including:

1. Shared-password access page.
2. Protected application list page.
3. Protected individual application profile page.
4. D1 integration for retrieving applications.
5. Secure Cloudflare Worker authentication.
6. Secure R2 image and document access.
7. Image preview and download functionality.
8. PDF preview and download functionality.
9. Responsive UI for desktop and mobile.
10. Proper loading, empty, and error states.

Update documentation if new environment variables, Worker secrets, API routes, or deployment steps are introduced.

## Final Instructions

- Do not just create static UI mockups. Implement fully functional pages connected to the actual database and R2 storage.
- Do not use mock applications or hardcoded student information.
- Do not create a new database or storage bucket.
- Do not break existing admission functionality.
- Do not expose private application information before successful backend authentication.
- Follow the existing code quality, architecture, and design conventions.
- Implement the complete feature, not just the frontend.

**Before finishing, provide a concise implementation report listing the files created or modified, new API endpoints, required Cloudflare secrets, and tests performed. Clearly identify anything that could not be completed.**