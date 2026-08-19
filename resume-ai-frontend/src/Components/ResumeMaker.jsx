import React, { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "./ResumePDF";
import "./ResumeMaker.css";

const ResumeMaker = () => {
  const [resume, setResume] = useState({
    personalInformation: {
      fullName: "",
      email: "",
      phoneNumber: "",
      location: "",
      linkedIn: "",
      gitHub: "",
      portfolio: "",
    },

    summary: "",

    skills: {
      programmingLanguages: [],
      development: [],
      databaseAndCloud: [],
      otherSkills: [],
    },

    experience: [
      {
        jobTitle: "",
        company: "",
        location: "",
        duration: "",
        responsibility: "",
      },
    ],

    education: [
      {
        degree: "",
        university: "",
        location: "",
        graduationYear: "",
      },
    ],

    certifications: [
      {
        title: "",
        issuingOrganization: "",
        year: "",
      },
    ],

    projects: [
      {
        title: "",
        description: "",
        technologiesUsed: [],
        githubLink: "",
      },
    ],

    achievements: [
      {
        title: "",
        year: "",
        extraInformation: "",
      },
    ],
  });

  const [description, setDescription] = useState("");


  const handlePersonalInformationChange = (event) => {
    const { name, value } = event.target;

    setResume({
      ...resume,
      personalInformation: {
        ...resume.personalInformation,
        [name]: value,
      },
    });
  };


  const handleSummaryChange = (event) => {
    setResume({
      ...resume,
      summary: event.target.value,
    });
  };


  const handleExperienceChange = (index, event) => {
    const { name, value } = event.target;

    const updatedExperience = [...resume.experience];

    updatedExperience[index] = {
      ...updatedExperience[index],
      [name]: value,
    };

    setResume({
      ...resume,
      experience: updatedExperience,
    });
  };

  const addExperience = () => {
    setResume({
      ...resume,
      experience: [
        ...resume.experience,
        {
          jobTitle: "",
          company: "",
          location: "",
          duration: "",
          responsibility: "",
        },
      ],
    });
  };

  const removeExperience = (index) => {
    const updatedExperience = resume.experience.filter((_, i) => i !== index);

    setResume({
      ...resume,
      experience: updatedExperience,
    });
  };


  const handleEducationChange = (index, event) => {
    const { name, value } = event.target;

    const updatedEducation = [...resume.education];

    updatedEducation[index] = {
      ...updatedEducation[index],
      [name]: value,
    };

    setResume({
      ...resume,
      education: updatedEducation,
    });
  };

  const addEducation = () => {
    setResume({
      ...resume,
      education: [
        ...resume.education,
        {
          degree: "",
          university: "",
          location: "",
          graduationYear: "",
        },
      ],
    });
  };

  const removeEducation = (index) => {
    const updatedEducation = resume.education.filter((_, i) => i !== index);

    setResume({
      ...resume,
      education: updatedEducation,
    });
  };


  const handleCertificationChange = (index, event) => {
    const { name, value } = event.target;

    const updatedCertifications = [...resume.certifications];

    updatedCertifications[index] = {
      ...updatedCertifications[index],
      [name]: value,
    };

    setResume({
      ...resume,
      certifications: updatedCertifications,
    });
  };

  const addCertification = () => {
    setResume({
      ...resume,
      certifications: [
        ...resume.certifications,
        {
          title: "",
          issuingOrganization: "",
          year: "",
        },
      ],
    });
  };

  const removeCertification = (index) => {
    const updatedCertifications = resume.certifications.filter(
      (_, i) => i !== index,
    );

    setResume({
      ...resume,
      certifications: updatedCertifications,
    });
  };


  const handleProjectChange = (index, event) => {
    const { name, value } = event.target;

    const updatedProjects = [...resume.projects];

    updatedProjects[index] = {
      ...updatedProjects[index],
      [name]: value,
    };

    setResume({
      ...resume,
      projects: updatedProjects,
    });
  };

  const handleProjectTechnologiesChange = (index, event) => {
    const technologies = event.target.value
      .split(",")
      .map((technology) => technology.trim())
      .filter((technology) => technology !== "");

    const updatedProjects = [...resume.projects];

    updatedProjects[index] = {
      ...updatedProjects[index],
      technologiesUsed: technologies,
    };

    setResume({
      ...resume,
      projects: updatedProjects,
    });
  };

  const addProject = () => {
    setResume({
      ...resume,
      projects: [
        ...resume.projects,
        {
          title: "",
          description: "",
          technologiesUsed: [],
          githubLink: "",
        },
      ],
    });
  };

  const removeProject = (index) => {
    const updatedProjects = resume.projects.filter((_, i) => i !== index);

    setResume({
      ...resume,
      projects: updatedProjects,
    });
  };


  const handleAchievementChange = (index, event) => {
    const { name, value } = event.target;

    const updatedAchievements = [...resume.achievements];

    updatedAchievements[index] = {
      ...updatedAchievements[index],
      [name]: value,
    };

    setResume({
      ...resume,
      achievements: updatedAchievements,
    });
  };

  const addAchievement = () => {
    setResume({
      ...resume,
      achievements: [
        ...resume.achievements,
        {
          title: "",
          year: "",
          extraInformation: "",
        },
      ],
    });
  };

  const removeAchievement = (index) => {
    const updatedAchievements = resume.achievements.filter(
      (_, i) => i !== index,
    );

    setResume({
      ...resume,
      achievements: updatedAchievements,
    });
  };


  const handleDescriptionSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/resume", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: description,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      console.log("Generated Resume:");
      console.log(data);

      setResume(data);
    } catch (error) {
      console.error("Error generating resume:", error);
    }
  };

  return (
    <div className="resume-builder">

      <form className="ai-panel" onSubmit={handleDescriptionSubmit}>
        <span className="eyebrow">Draft assist</span>
        <h1>Generate with AI</h1>
        <p className="hint">
          Describe your education, skills, experience, projects, and
          achievements — the form below fills itself in.
        </p>

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="e.g. Final-year CS student, built a full-stack MERN app with Gemini AI integration, interned on a Spring Boot team..."
        />

        <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
          Generate Resume
        </button>
      </form>


      <form className="resume-form">

        <section className="section">
          <h1 className="section-heading">Personal Information</h1>

          <div className="field">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={resume.personalInformation.fullName}
              onChange={handlePersonalInformationChange}
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={resume.personalInformation.email}
              onChange={handlePersonalInformationChange}
            />
          </div>

          <div className="field">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="text"
              value={resume.personalInformation.phoneNumber}
              onChange={handlePersonalInformationChange}
            />
          </div>

          <div className="field">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              value={resume.personalInformation.location}
              onChange={handlePersonalInformationChange}
            />
          </div>

          <div className="field">
            <label htmlFor="linkedIn">LinkedIn</label>
            <input
              id="linkedIn"
              name="linkedIn"
              type="text"
              value={resume.personalInformation.linkedIn}
              onChange={handlePersonalInformationChange}
            />
          </div>

          <div className="field">
            <label htmlFor="gitHub">GitHub</label>
            <input
              id="gitHub"
              name="gitHub"
              type="text"
              value={resume.personalInformation.gitHub}
              onChange={handlePersonalInformationChange}
            />
          </div>

          <div className="field">
            <label htmlFor="portfolio">Portfolio</label>
            <input
              id="portfolio"
              name="portfolio"
              type="text"
              value={resume.personalInformation.portfolio}
              onChange={handlePersonalInformationChange}
            />
          </div>
        </section>


        <section className="section">
          <h1 className="section-heading">Summary</h1>

          <div className="field wide">
            <label htmlFor="summary">Professional Summary</label>
            <textarea
              id="summary"
              name="summary"
              value={resume.summary}
              onChange={handleSummaryChange}
              placeholder="Enter Professional Summary"
            />
          </div>
        </section>


        <section className="section">
          <h1 className="section-heading">Skills</h1>


          <div className="skill-group">
            <h2>Programming Languages</h2>

            {resume.skills.programmingLanguages.map((skill, index) => (
              <div className="skill-row" key={index}>
                <input
                  type="text"
                  value={skill}
                  onChange={(event) => {
                    const updatedSkills = [...resume.skills.programmingLanguages];

                    updatedSkills[index] = event.target.value;

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        programmingLanguages: updatedSkills,
                      },
                    });
                  }}
                />

                <button
                  type="button"
                  className="btn btn-remove"
                  onClick={() => {
                    const updatedSkills = resume.skills.programmingLanguages.filter(
                      (_, i) => i !== index,
                    );

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        programmingLanguages: updatedSkills,
                      },
                    });
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-add"
              onClick={() => {
                setResume({
                  ...resume,
                  skills: {
                    ...resume.skills,
                    programmingLanguages: [
                      ...resume.skills.programmingLanguages,
                      "",
                    ],
                  },
                });
              }}
            >
              + Add Programming Language
            </button>
          </div>


          <div className="skill-group">
            <h2>Development</h2>

            {resume.skills.development.map((skill, index) => (
              <div className="skill-row" key={index}>
                <input
                  type="text"
                  value={skill}
                  onChange={(event) => {
                    const updatedSkills = [...resume.skills.development];

                    updatedSkills[index] = event.target.value;

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        development: updatedSkills,
                      },
                    });
                  }}
                />

                <button
                  type="button"
                  className="btn btn-remove"
                  onClick={() => {
                    const updatedSkills = resume.skills.development.filter(
                      (_, i) => i !== index,
                    );

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        development: updatedSkills,
                      },
                    });
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-add"
              onClick={() => {
                setResume({
                  ...resume,
                  skills: {
                    ...resume.skills,
                    development: [...resume.skills.development, ""],
                  },
                });
              }}
            >
              + Add Development Skill
            </button>
          </div>


          <div className="skill-group">
            <h2>Database and Cloud</h2>

            {resume.skills.databaseAndCloud.map((skill, index) => (
              <div className="skill-row" key={index}>
                <input
                  type="text"
                  value={skill}
                  onChange={(event) => {
                    const updatedSkills = [...resume.skills.databaseAndCloud];

                    updatedSkills[index] = event.target.value;

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        databaseAndCloud: updatedSkills,
                      },
                    });
                  }}
                />

                <button
                  type="button"
                  className="btn btn-remove"
                  onClick={() => {
                    const updatedSkills = resume.skills.databaseAndCloud.filter(
                      (_, i) => i !== index,
                    );

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        databaseAndCloud: updatedSkills,
                      },
                    });
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-add"
              onClick={() => {
                setResume({
                  ...resume,
                  skills: {
                    ...resume.skills,
                    databaseAndCloud: [...resume.skills.databaseAndCloud, ""],
                  },
                });
              }}
            >
              + Add Database / Cloud Skill
            </button>
          </div>


          <div className="skill-group">
            <h2>Other Skills</h2>

            {resume.skills.otherSkills.map((skill, index) => (
              <div className="skill-row" key={index}>
                <input
                  type="text"
                  value={skill}
                  onChange={(event) => {
                    const updatedSkills = [...resume.skills.otherSkills];

                    updatedSkills[index] = event.target.value;

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        otherSkills: updatedSkills,
                      },
                    });
                  }}
                />

                <button
                  type="button"
                  className="btn btn-remove"
                  onClick={() => {
                    const updatedSkills = resume.skills.otherSkills.filter(
                      (_, i) => i !== index,
                    );

                    setResume({
                      ...resume,
                      skills: {
                        ...resume.skills,
                        otherSkills: updatedSkills,
                      },
                    });
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-add"
              onClick={() => {
                setResume({
                  ...resume,
                  skills: {
                    ...resume.skills,
                    otherSkills: [...resume.skills.otherSkills, ""],
                  },
                });
              }}
            >
              + Add Other Skill
            </button>
          </div>
        </section>


        <section className="section">
          <h1 className="section-heading">Experience</h1>

          {resume.experience.map((experience, index) => (
            <div className="entry-card" key={index}>
              <span className="entry-label">Experience {index + 1}</span>

              <div className="field">
                <label>Job Title</label>
                <input
                  name="jobTitle"
                  value={experience.jobTitle}
                  onChange={(event) => handleExperienceChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Company</label>
                <input
                  name="company"
                  value={experience.company}
                  onChange={(event) => handleExperienceChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Location</label>
                <input
                  name="location"
                  value={experience.location}
                  onChange={(event) => handleExperienceChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Duration</label>
                <input
                  name="duration"
                  placeholder="Jun 2026 - Jul 2026"
                  value={experience.duration}
                  onChange={(event) => handleExperienceChange(index, event)}
                />
              </div>

              <div className="field wide">
                <label>Responsibility</label>
                <textarea
                  name="responsibility"
                  value={experience.responsibility}
                  onChange={(event) => handleExperienceChange(index, event)}
                />
              </div>

              <button
                type="button"
                className="btn btn-remove"
                onClick={() => removeExperience(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <button type="button" className="btn btn-add" onClick={addExperience}>
            + Add Experience
          </button>
        </section>


        <section className="section">
          <h1 className="section-heading">Education</h1>

          {resume.education.map((education, index) => (
            <div className="entry-card" key={index}>
              <span className="entry-label">Education {index + 1}</span>

              <div className="field">
                <label>Degree</label>
                <input
                  name="degree"
                  value={education.degree}
                  onChange={(event) => handleEducationChange(index, event)}
                />
              </div>

              <div className="field">
                <label>University</label>
                <input
                  name="university"
                  value={education.university}
                  onChange={(event) => handleEducationChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Location</label>
                <input
                  name="location"
                  value={education.location}
                  onChange={(event) => handleEducationChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Graduation Year</label>
                <input
                  name="graduationYear"
                  value={education.graduationYear}
                  onChange={(event) => handleEducationChange(index, event)}
                />
              </div>

              <button
                type="button"
                className="btn btn-remove"
                onClick={() => removeEducation(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <button type="button" className="btn btn-add" onClick={addEducation}>
            + Add Education
          </button>
        </section>


        <section className="section">
          <h1 className="section-heading">Certifications</h1>

          {resume.certifications.map((certification, index) => (
            <div className="entry-card" key={index}>
              <span className="entry-label">Certification {index + 1}</span>

              <div className="field">
                <label>Title</label>
                <input
                  name="title"
                  value={certification.title}
                  onChange={(event) => handleCertificationChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Issuing Organization</label>
                <input
                  name="issuingOrganization"
                  value={certification.issuingOrganization}
                  onChange={(event) => handleCertificationChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Year</label>
                <input
                  name="year"
                  value={certification.year}
                  onChange={(event) => handleCertificationChange(index, event)}
                />
              </div>

              <button
                type="button"
                className="btn btn-remove"
                onClick={() => removeCertification(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <button type="button" className="btn btn-add" onClick={addCertification}>
            + Add Certification
          </button>
        </section>


        <section className="section">
          <h1 className="section-heading">Projects</h1>

          {resume.projects.map((project, index) => (
            <div className="entry-card" key={index}>
              <span className="entry-label">Project {index + 1}</span>

              <div className="field">
                <label>Title</label>
                <input
                  name="title"
                  value={project.title}
                  onChange={(event) => handleProjectChange(index, event)}
                />
              </div>

              <div className="field wide">
                <label>Description</label>
                <textarea
                  name="description"
                  value={project.description}
                  onChange={(event) => handleProjectChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Technologies Used</label>
                <input
                  type="text"
                  placeholder="Java, Spring Boot, MySQL"
                  value={project.technologiesUsed.join(", ")}
                  onChange={(event) =>
                    handleProjectTechnologiesChange(index, event)
                  }
                />
              </div>

              <div className="field">
                <label>GitHub Link</label>
                <input
                  name="githubLink"
                  type="text"
                  value={project.githubLink}
                  onChange={(event) => handleProjectChange(index, event)}
                />
              </div>

              <button
                type="button"
                className="btn btn-remove"
                onClick={() => removeProject(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <button type="button" className="btn btn-add" onClick={addProject}>
            + Add Project
          </button>
        </section>


        <section className="section">
          <h1 className="section-heading">Achievements</h1>

          {resume.achievements.map((achievement, index) => (
            <div className="entry-card" key={index}>
              <span className="entry-label">Achievement {index + 1}</span>

              <div className="field">
                <label>Title</label>
                <input
                  name="title"
                  value={achievement.title}
                  onChange={(event) => handleAchievementChange(index, event)}
                />
              </div>

              <div className="field">
                <label>Year</label>
                <input
                  name="year"
                  value={achievement.year}
                  onChange={(event) => handleAchievementChange(index, event)}
                />
              </div>

              <div className="field wide">
                <label>Extra Information</label>
                <textarea
                  name="extraInformation"
                  value={achievement.extraInformation}
                  onChange={(event) => handleAchievementChange(index, event)}
                />
              </div>

              <button
                type="button"
                className="btn btn-remove"
                onClick={() => removeAchievement(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <button type="button" className="btn btn-add" onClick={addAchievement}>
            + Add Achievement
          </button>
        </section>

      <div className="download-bar">
        <PDFDownloadLink
          className="btn btn-download"
          document={<ResumePDF resume={resume} />}
          fileName="resume.pdf"

          style={{color:"white"}}
        >
          {({ loading }) => (loading ? "Generating PDF..." : "Download Resume")}
        </PDFDownloadLink>
      </div>
      </form>

      
    </div>
  );
};

export default ResumeMaker;