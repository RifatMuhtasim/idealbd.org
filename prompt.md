## Task: Remove Student Future Poster Generation and Update the Admission Photo Collection Flow

### Context

Currently, on the Online Admission page (`/admission`), the system collects the student's photo at the beginning of the process, when a guardian enters the student's name and mobile number to start the game.

The system then uses the student's photo to generate a **Student Future Generation Poster** using the ChatGPT Image Generation model.

We have decided to remove this feature completely.

Instead, the student's photo should be collected only in the **final admission step**, where the guardian provides the student's date of birth and uploads the Birth Certificate.

The only downloadable output should be the **Learning Roadmap**. The Student Future Generation Poster should no longer be generated or displayed.

### Tasks

**1. Investigate the Existing Implementation**
- First, identify all frontend and backend code responsible for generating the Student Future Generation Poster.
- Locate the ChatGPT Image Generation API integration used for this feature.
- Identify related API endpoints, services, components, state management, database fields, and background tasks.
- Understand the existing admission workflow before making changes.

**2. Completely Remove the Future Poster Feature**
- Remove all code specifically responsible for generating the Student Future Generation Poster.
- Remove the ChatGPT Image Generation model integration if it is exclusively used for this feature.
- Remove related API calls, backend services, endpoints, UI components, loading states, and unnecessary dependencies associated with poster generation.
- Remove the poster preview, display, and download functionality.
- Ensure no background task or automatic process attempts to generate the poster.
- Do not remove or break any unrelated ChatGPT/OpenAI integrations used elsewhere in the application.

**3. Update the Student Photo Collection Flow**

Update the `/admission` workflow as follows:

- **Initial Step:** The guardian enters the student's name and mobile number to start the process. Do not request, collect, or upload the student's photo at this stage.
- **Intermediate Steps:** Continue the existing admission workflow without requiring a student photo.
- **Final Admission Step:** When the guardian provides the student's date of birth and uploads the Birth Certificate, also require them to upload the student's photo.
- The student photo must be mandatory before the guardian can complete the admission process.
- Ensure the photo is properly validated, uploaded, stored, and associated with the correct student/admission record.

**4. Update the Final Download Experience**
- Keep the existing Learning Roadmap generation and download functionality.
- Remove all Student Future Generation Poster references and download options.
- The Learning Roadmap must remain available for download without depending on the poster generation process.

### Important Implementation Requirements

- Follow the existing project architecture, coding conventions, and design patterns.
- Check both frontend and backend to ensure the changes are consistent.
- Preserve existing student information, admission records, and other unrelated functionality.
- Do not introduce unnecessary database migrations or remove fields that are still used elsewhere.
- Handle photo upload errors and validation properly.
- Ensure existing admission workflows continue to work correctly after these changes.

### Testing and Verification

After implementation, verify that:

1. Guardians can start the admission process using only the student's name and mobile number.
2. No student photo is requested or uploaded during the initial step.
3. The student photo is mandatory in the final admission step.
4. The photo is successfully uploaded and associated with the correct student.
5. No Student Future Generation Poster is generated.
6. No ChatGPT Image Generation API request is made for the poster.
7. The Learning Roadmap can still be generated and downloaded successfully.
8. No existing admission functionality has been accidentally broken.

**Expected Result:** The Student Future Generation Poster feature is completely removed. The student's photo is collected only during the final admission step, alongside the date of birth and Birth Certificate upload. The Learning Roadmap remains the only downloadable generated document.

**Important:** First investigate the existing implementation, then make the necessary changes. Do not perform unrelated refactoring or remove functionality outside the scope of this task.