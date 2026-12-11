# Task: Implement Class-Based Default Learning Roadmaps (Class 1–5) with Automatic AI Fallback

## 1. Context

Currently, when a student completes the assessment test, the system sends the student's test results to an LLM (AI) model. The AI analyzes the student's performance and generates a personalized Learning Roadmap.

However, there is a critical reliability issue: when the AI API has insufficient credits, reaches its usage limit, experiences an error, or becomes unavailable, the system falls back to a generic default learning sequence.

We need to replace this generic fallback with a structured, predefined Learning Roadmap for each class, from **Class play, nursery to Class 5**.

The system must always be able to provide a valid Learning Roadmap, even when the AI service is completely unavailable.

## 2. Tasks

### Task 1: Investigate the Existing Implementation

First, inspect the complete workflow responsible for generating the student's Learning Roadmap.

Identify:

- Where the student's assessment/test results are collected.
- Which API endpoint sends the results to the backend.
- Which backend service communicates with the LLM.
- How the AI-generated Learning Roadmap is processed and stored.
- How the current default/fallback learning sequence works.
- How the Learning Roadmap is displayed and made available for download.

Understand the existing architecture before making any changes.

### Task 2: Create Default Learning Roadmaps for Class 1–5

Create five separate, structured, predefined Learning Roadmaps:
1. play
2. nursery
3. Class 1
4. Class 2
5. Class 3
6. Class 4
7. Class 5

Each roadmap must be appropriate for the student's respective academic level.

**Learning Roadmap requirements:**

- Include age- and class-appropriate learning activities.
- Organize learning into logical steps or stages.
- Include relevant subjects and foundational skills.
- Define clear learning objectives for each step.
- Include practical activities and exercises.
- Progress from basic concepts to more advanced concepts.
- Maintain an appropriate difficulty level for each class.
- Make the roadmap educationally meaningful, structured, and achievable.

Do not simply duplicate the same learning steps across all five classes. Each class must have its own appropriate learning progression.

Store these predefined roadmaps in a maintainable and reusable structure, following the existing project architecture.

### Task 3: Implement Intelligent AI Fallback

Update the Learning Roadmap generation workflow with the following logic:

**Primary approach: AI-generated Learning Roadmap**

1. A student completes the assessment test.
2. The system retrieves the student's class and test results.
3. The system attempts to generate a personalized Learning Roadmap using the LLM.
4. If the AI successfully generates a valid roadmap, use the AI-generated roadmap.

**Fallback approach: Default Learning Roadmap**

If any of the following situations occur, automatically use the predefined roadmap for the student's class:

- AI API credits are exhausted.
- Insufficient API balance.
- API rate limits are reached.
- API timeout.
- Network or connectivity problems.
- AI provider is unavailable.
- Invalid or malformed AI responses.
- JSON parsing or response validation errors.
- Any unexpected exception during AI generation.

The fallback logic must select the correct roadmap based on the student's class.

For example:
- Class play student → Class play default roadmap.
- Class nursery student → Class nursery default roadmap.
- Class 1 student → Class 1 default roadmap.
- Class 2 student → Class 2 default roadmap.
- Class 3 student → Class 3 default roadmap.
- Class 4 student → Class 4 default roadmap.
- Class 5 student → Class 5 default roadmap.

**Important:** Never allow an AI failure to prevent a student from receiving a Learning Roadmap.

### Task 4: Validate AI Responses Before Using Them

Do not assume that a successful API response always contains a valid Learning Roadmap.

Before accepting an AI-generated roadmap:

- Verify that the response is not empty.
- Validate the expected data structure.
- Check that required fields are present.
- Ensure learning steps contain valid content.
- Handle malformed or incomplete responses.
- Reject invalid responses and trigger the class-based fallback.

Only use the AI-generated roadmap when it passes validation.

### Task 5: Maintain Consistent Learning Roadmap Output

Both AI-generated and default roadmaps must follow the same expected data structure and format.

Ensure that:

- The frontend can display both roadmap types without additional conditional rendering problems.
- The existing Learning Roadmap UI remains functional.
- The download functionality works for both AI-generated and default roadmaps.
- The student receives the correct roadmap associated with their assessment.
- The roadmap is saved and retrieved consistently using the existing database architecture.

## 3. Important Implementation Rules

1. Do not remove or break the existing AI-powered personalized roadmap generation.
2. Do not replace AI generation with default roadmaps permanently.
3. AI generation must remain the primary approach.
4. Default roadmaps must be used automatically whenever AI generation fails.
5. Never return an empty roadmap because of an AI service failure.
6. Never use a generic roadmap when a class-specific roadmap is available.
7. Do not introduce unnecessary API calls, database migrations, or architectural changes.
8. Avoid duplicating fallback logic across multiple files. Implement a centralized and reusable fallback mechanism.
9. Log AI failures appropriately for debugging and monitoring, without exposing sensitive API information to students or guardians.
10. Do not make unrelated changes to the existing application.

## 4. Testing and Verification

Verify the following scenarios:

| Scenario | Expected Result |
|---|---|
| AI API works correctly | Generate personalized AI roadmap |
| AI API credits exhausted | Use the student's class-based default roadmap |
| AI API rate limit reached | Use the default roadmap |
| AI API timeout | Use the default roadmap |
| Network connection fails | Use the default roadmap |
| AI returns an empty response | Use the default roadmap |
| AI returns invalid JSON | Use the default roadmap |
| AI returns incomplete roadmap | Use the default roadmap |
| Class 1 student | Receive Class 1 default roadmap |
| Class 2 student | Receive Class 2 default roadmap |
| Class 3 student | Receive Class 3 default roadmap |
| Class 4 student | Receive Class 4 default roadmap |
| Class 5 student | Receive Class 5 default roadmap |
| Default roadmap is generated | Display and download successfully |

Also verify that the fallback mechanism works even when the AI API is completely unavailable.

## 5. Expected Final Result

The application must have two reliable Learning Roadmap generation methods:

- **Primary:** AI-powered personalized Learning Roadmap based on the student's assessment results.
- **Fallback:** Predefined, class-specific Learning Roadmap for Class 1–5.

The system must automatically switch to the appropriate default roadmap whenever AI generation fails for any reason.

**Final priority: Every student who successfully completes the assessment must receive a valid Learning Roadmap, regardless of AI API credit availability or service reliability.**

First investigate the existing implementation, then implement the solution, and finally test all five classes and the AI failure scenarios. Do not consider the task complete until the fallback mechanism has been verified.