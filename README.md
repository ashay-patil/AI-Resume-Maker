# AI Resume Maker

AI-powered resume builder that converts a user's resume description into a structured, editable resume using Spring Boot, Spring AI, and Ollama.

## Features

* Generate resume details from a natural-language description
* Extract personal information, summary, skills, experience, education, certifications, projects, and achievements
* Edit generated resume details
* Dynamically add or remove resume sections and skills
* Generate structured JSON resume data
* Local AI processing using Ollama

## Tech Stack

**Frontend**

* React.js
* JavaScript
* HTML/CSS

**Backend**

* Java
* Spring Boot
* Spring AI
* REST API
* Jackson

**AI**

* Ollama
* DeepSeek

## Architecture

```text
User
  ↓
React Frontend
  ↓
POST /resume
  ↓
Spring Boot
  ↓
Spring AI
  ↓
Ollama + DeepSeek
  ↓
Structured JSON
  ↓
ResumeResponse DTO
  ↓
React Resume Form
```

## Project Structure

```text
AI-Resume-Maker/
│
├── resume-ai-backend/
│   ├── src/main/java/com/resume/backend/
│   │   ├── controller/
│   │   ├── service/
│   │   └── DTO/
│   │
│   ├── src/main/resources/
│   │   └── resume_prompt.txt
│   │
│   └── pom.xml
│
└── resume-ai-frontend/
    ├── src/
    └── package.json
```

## API

### Generate Resume

```http
POST /resume
Content-Type: text/plain
```

The API accepts a user's resume description and returns structured resume information.
Example request:

```text
I am Ashay Patil, a Computer Engineering student from Pune, Maharashtra,
pursuing a Bachelor of Technology at Vishwakarma Institute of Technology
and graduating in 2027 with a CGPA of 9.07.

I have strong programming skills in Java, Python, C++, JavaScript and SQL.
I have experience with Spring Boot, Spring MVC, Spring Data JPA, REST APIs,
React, MySQL, MongoDB, Docker, OpenShift, Git and GitLab CI/CD.

I completed a Technology Developer Expert Summer Internship at Barclays in Pune from
June 2026 to July 2026, where I developed a reusable Spring Boot Info API
library for payment service metadata and worked on vulnerability remediation,
GitLab CI/CD, OpenShift, JIRA and Agile Scrum.

My projects include an AI Resume Maker built using Java, Spring Boot,
Spring AI, Ollama and DeepSeek; Study Vault built using React, Express.js,
MongoDB, Cloudinary, Multer and JWT; and an AI Code Debugger and Autofixer.

I was a Top 10 finalist at the OneLab Hackathon with a Deepfake and Fake
News Detection project. I have also solved more than 500 problems on
LeetCode.
```

Example response:

```json
{
  "personalInformation": {
    "fullName": "Ashay Patil",
    "email": "",
    "phoneNumber": "",
    "location": "Pune, Maharashtra",
    "linkedIn": null,
    "gitHub": null,
    "portfolio": null
  },
  "summary": "Computer Engineering student with a strong academic background and experience in backend development, artificial intelligence, cloud technologies and DevOps. Experienced in building Spring Boot applications, full-stack web applications and AI-powered software.",
  "skills": {
    "programmingLanguages": [
      "Java",
      "Python",
      "C++",
      "JavaScript",
      "SQL"
    ],
    "development": [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "REST APIs",
      "React",
      "Express.js"
    ],
    "databaseAndCloud": [
      "MySQL",
      "MongoDB",
      "Docker",
      "OpenShift",
      "GitLab CI/CD"
    ],
    "otherSkills": [
      "Git",
      "JIRA",
      "Agile Scrum",
      "Artificial Intelligence",
      "Data Structures and Algorithms"
    ]
  },
  "experience": [
    {
      "jobTitle": "Technology Developer Expert Summer Intern",
      "company": "Barclays",
      "location": "Pune, Maharashtra",
      "duration": "June 2026 - July 2026",
      "responsibility": "Developed a reusable Spring Boot Info API library for payment service metadata and worked on vulnerability remediation, GitLab CI/CD, OpenShift, JIRA and Agile Scrum."
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Technology in Computer Engineering",
      "university": "Vishwakarma Institute of Technology",
      "location": "Pune, Maharashtra",
      "graduationYear": "2027"
    }
  ],
  "certifications": [],
  "projects": [
    {
      "title": "AI Resume Maker",
      "description": "An AI-powered resume generation application that converts a user's resume description into a structured professional resume.",
      "technologiesUsed": [
        "Java",
        "Spring Boot",
        "Spring AI",
        "Ollama",
        "DeepSeek"
      ],
      "githubLink": null
    },
    {
      "title": "Study Vault",
      "description": "A full-stack web application that allows students to organize and manage their study materials.",
      "technologiesUsed": [
        "React",
        "Express.js",
        "MongoDB",
        "Cloudinary",
        "Multer",
        "JWT"
      ],
      "githubLink": null
    },
    {
      "title": "AI Code Debugger and Autofixer",
      "description": "An AI-powered application that analyzes source code, identifies errors and provides automated fixes.",
      "technologiesUsed": [],
      "githubLink": null
    }
  ],
  "achievements": [
    {
      "title": "OneLab Hackathon Top 10 Finalist",
      "year": "2025",
      "extraInformation": "Reached the Top 10 finalists with a Deepfake and Fake News Detection project."
    },
    {
      "title": "LeetCode",
      "year": "",
      "extraInformation": "Solved more than 230 problems involving data structures and algorithms."
    }
  ]
}
```


## Setup

### 1. Install Ollama

Pull the required model:

```bash
ollama pull deepseek-r1:latest
```

Verify:

```bash
ollama list
```

Ollama runs on:

```text
http://localhost:11434
```

### 2. Run Backend

```bash
cd resume-ai-backend
mvnw.cmd spring-boot:run
```

Backend:

```text
http://localhost:8080
```

### 3. Run Frontend

```bash
cd resume-ai-frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## Configuration

Spring AI communicates with the local Ollama instance.

```properties
spring.ai.ollama.base-url=http://localhost:11434
spring.ai.ollama.chat.options.model=deepseek-r1:1.5b
```

The AI prompt is stored in:

```text
src/main/resources/resume_prompt.txt
```

The prompt instructs the AI to return a fixed JSON structure that is deserialized into the `ResumeResponse` DTO.

## Resume Sections

* Personal Information
* Professional Summary
* Skills
* Experience
* Education
* Certifications
* Projects
* Achievements

## Future Improvements

* PDF resume generation
* Multiple resume templates
* Resume preview
* ATS score and optimization
* Job-description based resume customization
* User authentication
* Save multiple resumes
* Database integration
* Cloud deployment
* Support for additional AI models

