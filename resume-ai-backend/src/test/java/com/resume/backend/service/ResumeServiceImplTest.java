package com.resume.backend.service;

import com.resume.backend.DTO.Interest;
import com.resume.backend.DTO.ResumeResponse;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import tools.jackson.databind.ObjectMapper;
import org.mockito.junit.jupiter.MockitoExtension;
import org.junit.jupiter.api.extension.ExtendWith;
import com.resume.backend.DTO.Achievement;
import com.resume.backend.DTO.Certification;
import com.resume.backend.DTO.Education;
import com.resume.backend.DTO.Experience;
import com.resume.backend.DTO.Language;
import com.resume.backend.DTO.PersonalInformation;
import com.resume.backend.DTO.Project;
import com.resume.backend.DTO.Skill;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ResumeServiceImplTest {

    @Mock
    private ChatClient.Builder builder;

    @Mock
    private ChatClient chatClient;

    @Mock
    ChatClient.ChatClientRequestSpec chatClientRequestSpec;

    @Mock
    ChatClient.CallResponseSpec callResponseSpec;

    @Mock
    private ObjectMapper objectMapper;

    private ResumeService resumeService;

    @BeforeEach
    void setup() {
        when(builder.build()).thenReturn(chatClient);
        when(chatClient.prompt(any(Prompt.class))).thenReturn(chatClientRequestSpec);
        when(chatClientRequestSpec.call()).thenReturn(callResponseSpec);
        resumeService = new ResumeServiceImpl(
                builder,
                objectMapper
        );
    }

    @Test
    void generateResumeResponse_shouldReturnResumeResponse()
            throws Exception {

        // Arrange
        String userDescription = """
        My name is Ashay Patil. I am a Computer Engineering student based in Pune, Maharashtra.
        I am pursuing a Bachelor of Technology in Computer Engineering at Vishwakarma Institute
        of Technology, Pune, and I expect to graduate in 2027. My CGPA is 9.07 out of 10.

        I have strong programming skills in Java, Python, C++, JavaScript and SQL. I have advanced
        knowledge of Java and intermediate to advanced knowledge of Spring Boot, Spring MVC,
        Spring Data JPA, REST APIs, MySQL, MongoDB, Git and GitHub. I also have experience with
        Docker, Kubernetes, OpenShift, GitLab CI/CD and Linux.

        I completed a Technology Expert Summer Internship at Barclays in Pune from June 2026
        to July 2026. During the internship, I developed a reusable Spring Boot Info API library
        for payment service metadata. I also worked on vulnerability remediation and fixed
        vulnerabilities identified by Wiz. I worked with Agile Scrum, JIRA, GitLab CI/CD and
        OpenShift as part of the development and deployment process.

        I have developed several software projects. One of my projects is an AI Resume Maker
        using Java, Spring Boot, Spring AI, Ollama and DeepSeek. The application accepts a user's
        resume description and uses an AI model to generate a structured resume response in JSON.

        Another project is Study Vault, a full-stack web application built using React, Express.js,
        MongoDB, Cloudinary, Multer and JWT authentication. The application allows students to
        organize and manage their study materials.

        I also worked on an AI Code Debugger and Autofixer that analyzes source code, identifies
        errors and provides automated fixes using artificial intelligence.

        I participated in the OneLab Hackathon and my team reached the Top 10 finalists with a
        Deepfake and Fake News Detection project.

        I have solved more than 230 problems on LeetCode and regularly practice data structures
        and algorithms. I am comfortable with arrays, strings, hash maps, recursion, dynamic
        programming, binary search, sliding window and other common DSA concepts.

        My interests include artificial intelligence, machine learning, backend development,
        distributed systems, cloud computing, DevOps, system design and competitive programming.

        I speak English, Hindi and Marathi.

        My career goal is to become a strong software engineer specializing in backend systems,
        distributed systems and artificial intelligence. I am particularly interested in building
        scalable and reliable software products.
        """;

        String chatClientResponse = """
        {
          "personalInformation": {
            "fullName": "Ashay Patil",
            "email": "ashay.patil@example.com",
            "phoneNumber": "+91-9876543210",
            "location": "Pune, Maharashtra",
            "linkedIn": "https://linkedin.com/in/ashaypatil",
            "gitHub": "https://github.com/ashaypatil",
            "portfolio": null
          },
          "summary": "Computer Engineering student with strong experience in Java, Spring Boot, backend development, artificial intelligence, cloud technologies and DevOps. Interested in building scalable backend systems and AI-powered applications.",
          "skills": [
            {
              "title": "Java",
              "level": "Advanced"
            },
            {
              "title": "Spring Boot",
              "level": "Advanced"
            },
            {
              "title": "Python",
              "level": "Intermediate"
            },
            {
              "title": "JavaScript",
              "level": "Intermediate"
            },
            {
              "title": "SQL",
              "level": "Advanced"
            },
            {
              "title": "Docker",
              "level": "Intermediate"
            },
            {
              "title": "Kubernetes",
              "level": "Intermediate"
            }
          ],
          "experience": [
            {
              "jobTitle": "Technology Expert Summer Intern",
              "company": "Barclays",
              "location": "Pune, Maharashtra",
              "duration": "Jun 2026 - Jul 2026",
              "responsibility": "Developed a reusable Spring Boot Info API library for payment service metadata, remediated security vulnerabilities identified by Wiz, and worked with GitLab CI/CD, OpenShift, JIRA and Agile Scrum."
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
          "certifications": [
            {
              "title": "Complete Machine Learning and Deep Learning Bootcamp",
              "issuingOrganization": "Udemy",
              "year": "2026"
            }
          ],
          "projects": [
            {
              "title": "AI Resume Maker",
              "description": "An AI-powered resume generation application that converts a user's resume description into a structured professional resume using a large language model.",
              "technologiesUsed": [
                "Java",
                "Spring Boot",
                "Spring AI",
                "Ollama",
                "DeepSeek",
                "REST API"
              ],
              "githubLink": null
            },
            {
              "title": "Study Vault",
              "description": "A full-stack application for students to organize and manage study materials with authentication and cloud storage.",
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
              "description": "An AI-powered application that analyzes source code, identifies programming errors and provides automated fixes.",
              "technologiesUsed": [
                "Java",
                "Spring Boot",
                "Artificial Intelligence",
                "REST API"
              ],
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
              "year": "2026",
              "extraInformation": "Solved more than 230 data structures and algorithms problems."
            }
          ],
          "languages": [
            {
              "id": 1,
              "name": "English"
            },
            {
              "id": 2,
              "name": "Hindi"
            },
            {
              "id": 3,
              "name": "Marathi"
            }
          ],
          "interests": [
            {
              "id": 1,
              "name": "Artificial Intelligence"
            },
            {
              "id": 2,
              "name": "Backend Development"
            },
            {
              "id": 3,
              "name": "Distributed Systems"
            },
            {
              "id": 4,
              "name": "Cloud Computing"
            },
            {
              "id": 5,
              "name": "DevOps"
            },
            {
              "id": 6,
              "name": "Competitive Programming"
            }
          ]
        }
        """;

        ResumeResponse expectedResponse = new ResumeResponse();

        PersonalInformation personalInformation = new PersonalInformation();
        personalInformation.setFullName("Ashay Patil");
        personalInformation.setEmail("ashay.patil@example.com");
        personalInformation.setPhoneNumber("+91-9876543210");
        personalInformation.setLocation("Pune, Maharashtra");
        personalInformation.setLinkedIn("https://linkedin.com/in/ashaypatil");
        personalInformation.setGitHub("https://github.com/ashaypatil");
        personalInformation.setPortfolio(null);

        expectedResponse.setPersonalInformation(personalInformation);

        expectedResponse.setSummary(
                "Computer Engineering student with strong experience in Java, Spring Boot, backend development, artificial intelligence, cloud technologies and DevOps. Interested in building scalable backend systems and AI-powered applications."
        );

        Skill java = new Skill();
        java.setTitle("Java");
        java.setLevel("Advanced");

        Skill springBoot = new Skill();
        springBoot.setTitle("Spring Boot");
        springBoot.setLevel("Advanced");

        Skill python = new Skill();
        python.setTitle("Python");
        python.setLevel("Intermediate");

        Skill javascript = new Skill();
        javascript.setTitle("JavaScript");
        javascript.setLevel("Intermediate");

        Skill sql = new Skill();
        sql.setTitle("SQL");
        sql.setLevel("Advanced");

        Skill docker = new Skill();
        docker.setTitle("Docker");
        docker.setLevel("Intermediate");

        Skill kubernetes = new Skill();
        kubernetes.setTitle("Kubernetes");
        kubernetes.setLevel("Intermediate");

        expectedResponse.setSkills(
                List.of(
                        java,
                        springBoot,
                        python,
                        javascript,
                        sql,
                        docker,
                        kubernetes
                )
        );

        Experience experience = new Experience();
        experience.setJobTitle("Technology Expert Summer Intern");
        experience.setCompany("Barclays");
        experience.setLocation("Pune, Maharashtra");
        experience.setDuration("Jun 2026 - Jul 2026");
        experience.setResponsibility(
                "Developed a reusable Spring Boot Info API library for payment service metadata, remediated security vulnerabilities identified by Wiz, and worked with GitLab CI/CD, OpenShift, JIRA and Agile Scrum."
        );

        expectedResponse.setExperience(
                List.of(experience)
        );

        Education education = new Education();
        education.setDegree("Bachelor of Technology in Computer Engineering");
        education.setUniversity("Vishwakarma Institute of Technology");
        education.setLocation("Pune, Maharashtra");
        education.setGraduationYear("2027");

        expectedResponse.setEducation(
                List.of(education)
        );

        Certification certification = new Certification();
        certification.setTitle(
                "Complete Machine Learning and Deep Learning Bootcamp"
        );
        certification.setIssuingOrganization("Udemy");
        certification.setYear("2026");

        expectedResponse.setCertifications(
                List.of(certification)
        );

        Project aiResumeMaker = new Project();
        aiResumeMaker.setTitle("AI Resume Maker");
        aiResumeMaker.setDescription(
                "An AI-powered resume generation application that converts a user's resume description into a structured professional resume using a large language model."
        );
        aiResumeMaker.setTechnologiesUsed(
                List.of(
                        "Java",
                        "Spring Boot",
                        "Spring AI",
                        "Ollama",
                        "DeepSeek",
                        "REST API"
                )
        );
        aiResumeMaker.setGithubLink(null);

        Project studyVault = new Project();
        studyVault.setTitle("Study Vault");
        studyVault.setDescription(
                "A full-stack application for students to organize and manage study materials with authentication and cloud storage."
        );
        studyVault.setTechnologiesUsed(
                List.of(
                        "React",
                        "Express.js",
                        "MongoDB",
                        "Cloudinary",
                        "Multer",
                        "JWT"
                )
        );
        studyVault.setGithubLink(null);

        Project aiCodeDebugger = new Project();
        aiCodeDebugger.setTitle("AI Code Debugger and Autofixer");
        aiCodeDebugger.setDescription(
                "An AI-powered application that analyzes source code, identifies programming errors and provides automated fixes."
        );
        aiCodeDebugger.setTechnologiesUsed(
                List.of(
                        "Java",
                        "Spring Boot",
                        "Artificial Intelligence",
                        "REST API"
                )
        );
        aiCodeDebugger.setGithubLink(null);

        expectedResponse.setProjects(
                List.of(
                        aiResumeMaker,
                        studyVault,
                        aiCodeDebugger
                )
        );

        Achievement hackathon = new Achievement();
        hackathon.setTitle("OneLab Hackathon Top 10 Finalist");
        hackathon.setYear("2025");
        hackathon.setExtraInformation(
                "Reached the Top 10 finalists with a Deepfake and Fake News Detection project."
        );

        Achievement leetcode = new Achievement();
        leetcode.setTitle("LeetCode");
        leetcode.setYear("2026");
        leetcode.setExtraInformation(
                "Solved more than 230 data structures and algorithms problems."
        );

        expectedResponse.setAchievements(
                List.of(
                        hackathon,
                        leetcode
                )
        );

        Language english = new Language();
        english.setId(1);
        english.setName("English");

        Language hindi = new Language();
        hindi.setId(2);
        hindi.setName("Hindi");

        Language marathi = new Language();
        marathi.setId(3);
        marathi.setName("Marathi");

        expectedResponse.setLanguages(
                List.of(
                        english,
                        hindi,
                        marathi
                )
        );

        Interest artificialIntelligence = new Interest();
        artificialIntelligence.setId(1);
        artificialIntelligence.setName("Artificial Intelligence");

        Interest backendDevelopment = new Interest();
        backendDevelopment.setId(2);
        backendDevelopment.setName("Backend Development");

        Interest distributedSystems = new Interest();
        distributedSystems.setId(3);
        distributedSystems.setName("Distributed Systems");

        Interest cloudComputing = new Interest();
        cloudComputing.setId(4);
        cloudComputing.setName("Cloud Computing");

        Interest devOps = new Interest();
        devOps.setId(5);
        devOps.setName("DevOps");

        Interest competitiveProgramming = new Interest();
        competitiveProgramming.setId(6);
        competitiveProgramming.setName("Competitive Programming");

        expectedResponse.setInterests(
                List.of(
                        artificialIntelligence,
                        backendDevelopment,
                        distributedSystems,
                        cloudComputing,
                        devOps,
                        competitiveProgramming
                )
        );
        when(callResponseSpec
                .content())
                .thenReturn(chatClientResponse);

        when(objectMapper.readValue(
                chatClientResponse,
                ResumeResponse.class
        )).thenReturn(expectedResponse);

        ResumeResponse actualResponse =
                resumeService.generateResumeResponse(userDescription);

        assertNotNull(actualResponse);
        assertEquals(actualResponse, expectedResponse);
    }
}