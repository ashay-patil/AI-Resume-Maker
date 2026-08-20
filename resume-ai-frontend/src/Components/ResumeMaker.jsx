import React, { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import ResumePDF from "./ResumePDF";
import "./ResumeMaker.css";

// Safely converts any skills/technologies value to an array.
// Handles: array, comma-separated string, undefined/null.
const toArray = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
    return String(value).split(",").map((v) => v.trim()).filter(Boolean);
};

// Safely converts a skills array back to a display string for the input field.
const arrayToString = (value) => toArray(value).join(", ");

const EMPTY_EXPERIENCE = { jobTitle: "", company: "", location: "", duration: "", responsibility: "" };
const EMPTY_EDUCATION  = { degree: "", university: "", location: "", graduationYear: "", cgpa: "" };
const EMPTY_PROJECT    = { title: "", description: "", technologiesUsed: [], githubLink: "" };
const EMPTY_CERT       = { title: "", issuingOrganization: "", year: "" };
const EMPTY_ACHIEVEMENT = { title: "", year: "", extraInformation: "" };

const ResumeMaker = () => {
    const [resume, setResume] = useState({
        personalInformation: {
            fullName: "", email: "", phoneNumber: "",
            location: "", linkedIn: "", gitHub: "", portfolio: "",
        },
        summary: "",
        skills: {
            programmingLanguages: [],
            development: [],
            databaseAndCloud: [],
            otherSkills: [],
        },
        experience:     [{ ...EMPTY_EXPERIENCE }],
        education:      [{ ...EMPTY_EDUCATION }],
        certifications: [{ ...EMPTY_CERT }],
        projects:       [{ ...EMPTY_PROJECT }],
        achievements:   [{ ...EMPTY_ACHIEVEMENT }],
    });

    // When AI fills the resume it may send skills as strings — normalise everything on load.
    const normaliseResume = (data) => ({
        ...data,
        skills: {
            programmingLanguages: toArray(data.skills?.programmingLanguages),
            development:          toArray(data.skills?.development),
            databaseAndCloud:     toArray(data.skills?.databaseAndCloud),
            otherSkills:          toArray(data.skills?.otherSkills),
        },
        projects: (data.projects || []).map((p) => ({
            ...p,
            // AI may send "link" or "githubLink"; normalise to githubLink
            githubLink: p.githubLink || p.link || "",
            // keep technologiesUsed as array internally; toArray handles string input
            technologiesUsed: toArray(p.technologiesUsed),
        })),
        experience:     data.experience     || [{ ...EMPTY_EXPERIENCE }],
        education:      data.education      || [{ ...EMPTY_EDUCATION }],
        certifications: data.certifications || [{ ...EMPTY_CERT }],
        achievements:   data.achievements   || [{ ...EMPTY_ACHIEVEMENT }],
    });

    const [description, setDescription] = useState("");

    // ── AI generation ──────────────────────────────────────────────
    const handleDescriptionSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch("http://localhost:8080/resume", {
                method: "POST",
                headers: { "Content-Type": "text/plain" },
                body: description,
            });
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            const data = await response.json();
            setResume(normaliseResume(data));
        } catch (error) {
            console.error("Error generating resume:", error);
        }
    };

    // ── Personal information ───────────────────────────────────────
    const handlePersonalChange = (e) => {
        const { name, value } = e.target;
        setResume((r) => ({ ...r, personalInformation: { ...r.personalInformation, [name]: value } }));
    };

    // ── Generic list-section helpers ──────────────────────────────
    const updateListItem = (section, index, field, value) => {
        setResume((r) => {
            const updated = [...r[section]];
            updated[index] = { ...updated[index], [field]: value };
            return { ...r, [section]: updated };
        });
    };

    const addListItem = (section, template) =>
        setResume((r) => ({ ...r, [section]: [...r[section], { ...template }] }));

    const removeListItem = (section, index) =>
        setResume((r) => ({ ...r, [section]: r[section].filter((_, i) => i !== index) }));

    // ── Skills (each category is an array; one input per item) ────
    const updateSkillItem = (category, index, value) => {
        setResume((r) => {
            const updated = [...r.skills[category]];
            updated[index] = value;
            return { ...r, skills: { ...r.skills, [category]: updated } };
        });
    };

    const addSkillItem = (category) =>
        setResume((r) => ({
            ...r,
            skills: { ...r.skills, [category]: [...r.skills[category], ""] },
        }));

    const removeSkillItem = (category, index) =>
        setResume((r) => ({
            ...r,
            skills: {
                ...r.skills,
                [category]: r.skills[category].filter((_, i) => i !== index),
            },
        }));

    // ── Technologies Used (stored as array, displayed as comma string) ──
    const handleTechChange = (index, value) => {
        // Store the raw string while typing; only split on blur so user can type freely
        setResume((r) => {
            const updated = [...r.projects];
            updated[index] = { ...updated[index], _techRaw: value };
            return { ...r, projects: updated };
        });
    };

    const commitTech = (index) => {
        setResume((r) => {
            const updated = [...r.projects];
            const raw = updated[index]._techRaw ?? arrayToString(updated[index].technologiesUsed);
            updated[index] = {
                ...updated[index],
                technologiesUsed: toArray(raw),
                _techRaw: undefined,
            };
            return { ...r, projects: updated };
        });
    };

    // ── Derived tech display value ─────────────────────────────────
    const techDisplayValue = (project) =>
        project._techRaw !== undefined
            ? project._techRaw
            : arrayToString(project.technologiesUsed);

    // ── Skill category config ──────────────────────────────────────
    const skillCategories = [
        { key: "programmingLanguages", label: "Programming Languages", addLabel: "+ Add Language" },
        { key: "development",          label: "Web Development",        addLabel: "+ Add Skill" },
        { key: "databaseAndCloud",     label: "Database & Cloud",       addLabel: "+ Add Skill" },
        { key: "otherSkills",          label: "Tools & Other",          addLabel: "+ Add Skill" },
    ];

    return (
        <div className="resume-builder">

            {/* ── AI panel ── */}
            <form className="ai-panel" onSubmit={handleDescriptionSubmit}>
                <span className="eyebrow">Draft assist</span>
                <h1>Generate with AI</h1>
                <p className="hint">
                    Describe your education, skills, experience, projects, and
                    achievements — the form below fills itself in.
                </p>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. Final-year CS student, built a full-stack MERN app with Gemini AI integration, interned on a Spring Boot team..."
                />
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                    Generate Resume
                </button>
            </form>

            {/* ── Manual form ── */}
            <form className="resume-form">

                {/* PERSONAL INFORMATION */}
                <section className="section">
                    <h1 className="section-heading">Personal Information</h1>
                    {[
                        { id: "fullName",    label: "Full Name",    type: "text" },
                        { id: "email",       label: "Email",        type: "email" },
                        { id: "phoneNumber", label: "Phone Number", type: "text" },
                        { id: "location",    label: "Location",     type: "text" },
                        { id: "linkedIn",    label: "LinkedIn URL", type: "text" },
                        { id: "gitHub",      label: "GitHub URL",   type: "text" },
                        { id: "portfolio",   label: "Portfolio URL",type: "text" },
                    ].map(({ id, label, type }) => (
                        <div className="field" key={id}>
                            <label htmlFor={id}>{label}</label>
                            <input
                                id={id} name={id} type={type}
                                value={resume.personalInformation[id]}
                                onChange={handlePersonalChange}
                            />
                        </div>
                    ))}
                </section>

                {/* SUMMARY */}
                <section className="section">
                    <h1 className="section-heading">Summary</h1>
                    <div className="field wide">
                        <label htmlFor="summary">Professional Summary</label>
                        <textarea
                            id="summary"
                            value={resume.summary}
                            placeholder="Brief overview of your background and goals"
                            onChange={(e) => setResume((r) => ({ ...r, summary: e.target.value }))}
                        />
                    </div>
                </section>

                {/* SKILLS */}
                <section className="section">
                    <h1 className="section-heading">Skills</h1>
                    {skillCategories.map(({ key, label, addLabel }) => (
                        <div className="skill-group" key={key}>
                            <h2>{label}</h2>
                            {resume.skills[key].map((skill, i) => (
                                <div className="skill-row" key={i}>
                                    <input
                                        type="text"
                                        value={skill}
                                        placeholder="e.g. React.js"
                                        onChange={(e) => updateSkillItem(key, i, e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-remove"
                                        onClick={() => removeSkillItem(key, i)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                            <button
                                type="button"
                                className="btn btn-add"
                                onClick={() => addSkillItem(key)}
                            >
                                {addLabel}
                            </button>
                        </div>
                    ))}
                </section>

                {/* EXPERIENCE */}
                <section className="section">
                    <h1 className="section-heading">Experience</h1>
                    {resume.experience.map((exp, i) => (
                        <div className="entry-card" key={i}>
                            <span className="entry-label">Experience {i + 1}</span>

                            <div className="field-grid">
                                <div className="field">
                                    <label>Job Title</label>
                                    <input
                                        value={exp.jobTitle}
                                        placeholder="Software Engineer"
                                        onChange={(e) => updateListItem("experience", i, "jobTitle", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Company</label>
                                    <input
                                        value={exp.company}
                                        placeholder="Acme Corp"
                                        onChange={(e) => updateListItem("experience", i, "company", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Location</label>
                                    <input
                                        value={exp.location}
                                        placeholder="Pune, India"
                                        onChange={(e) => updateListItem("experience", i, "location", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Duration</label>
                                    <input
                                        value={exp.duration}
                                        placeholder="Jun 2026 – Jul 2026"
                                        onChange={(e) => updateListItem("experience", i, "duration", e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="field wide">
                                <label>Responsibilities</label>
                                <textarea
                                    value={exp.responsibility}
                                    placeholder={"Enter each responsibility on a new line:\nBuilt REST APIs using Spring Boot\nDeployed services via GitLab CI/CD"}
                                    rows={5}
                                    onChange={(e) => updateListItem("experience", i, "responsibility", e.target.value)}
                                />
                                <span className="field-hint">One responsibility per line — each becomes a bullet point in the PDF.</span>
                            </div>

                            <button type="button" className="btn btn-remove" onClick={() => removeListItem("experience", i)}>
                                Remove Experience
                            </button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-add" onClick={() => addListItem("experience", EMPTY_EXPERIENCE)}>
                        + Add Experience
                    </button>
                </section>

                {/* EDUCATION */}
                <section className="section">
                    <h1 className="section-heading">Education</h1>
                    {resume.education.map((edu, i) => (
                        <div className="entry-card" key={i}>
                            <span className="entry-label">Education {i + 1}</span>

                            <div className="field-grid">
                                <div className="field">
                                    <label>University / Institute</label>
                                    <input
                                        value={edu.university}
                                        placeholder="Vishwakarma Institute of Technology"
                                        onChange={(e) => updateListItem("education", i, "university", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Degree</label>
                                    <input
                                        value={edu.degree}
                                        placeholder="B.Tech Computer Engineering"
                                        onChange={(e) => updateListItem("education", i, "degree", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Location</label>
                                    <input
                                        value={edu.location}
                                        placeholder="Pune, India"
                                        onChange={(e) => updateListItem("education", i, "location", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Year (Start – End)</label>
                                    <input
                                        value={edu.graduationYear}
                                        placeholder="2023 – 2027"
                                        onChange={(e) => updateListItem("education", i, "graduationYear", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>CGPA / Percentage <span className="field-optional">(optional)</span></label>
                                    <input
                                        value={edu.cgpa}
                                        placeholder="9.07 / 10.00"
                                        onChange={(e) => updateListItem("education", i, "cgpa", e.target.value)}
                                    />
                                </div>
                            </div>

                            <button type="button" className="btn btn-remove" onClick={() => removeListItem("education", i)}>
                                Remove Education
                            </button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-add" onClick={() => addListItem("education", EMPTY_EDUCATION)}>
                        + Add Education
                    </button>
                </section>

                {/* PROJECTS */}
                <section className="section">
                    <h1 className="section-heading">Projects</h1>
                    {resume.projects.map((project, i) => (
                        <div className="entry-card" key={i}>
                            <span className="entry-label">Project {i + 1}</span>

                            <div className="field">
                                <label>Project Title</label>
                                <input
                                    value={project.title}
                                    placeholder="Study Vault – Empower Student Learning"
                                    onChange={(e) => updateListItem("projects", i, "title", e.target.value)}
                                />
                            </div>

                            <div className="field">
                                <label>Technologies Used</label>
                                <input
                                    type="text"
                                    value={techDisplayValue(project)}
                                    placeholder="React.js, Node.js, MongoDB, Docker"
                                    onChange={(e) => handleTechChange(i, e.target.value)}
                                    onBlur={() => commitTech(i)}
                                />
                                <span className="field-hint">Separate with commas — e.g. React.js, Node.js, MongoDB</span>
                            </div>

                            <div className="field">
                                <label>GitHub Link <span className="field-optional">(optional)</span></label>
                                <input
                                    value={project.githubLink}
                                    placeholder="https://github.com/username/repo"
                                    onChange={(e) => updateListItem("projects", i, "githubLink", e.target.value)}
                                />
                            </div>

                            <div className="field wide">
                                <label>Description</label>
                                <textarea
                                    value={project.description}
                                    placeholder={"Enter each point on a new line:\nBuilt a full-stack platform to aggregate placement experiences\nIntegrated Gemini AI for personalised roadmaps"}
                                    rows={5}
                                    onChange={(e) => updateListItem("projects", i, "description", e.target.value)}
                                />
                                <span className="field-hint">One point per line — each becomes a bullet point in the PDF.</span>
                            </div>

                            <button type="button" className="btn btn-remove" onClick={() => removeListItem("projects", i)}>
                                Remove Project
                            </button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-add" onClick={() => addListItem("projects", EMPTY_PROJECT)}>
                        + Add Project
                    </button>
                </section>

                {/* CERTIFICATIONS */}
                <section className="section">
                    <h1 className="section-heading">Certifications</h1>
                    {resume.certifications.map((cert, i) => (
                        <div className="entry-card" key={i}>
                            <span className="entry-label">Certification {i + 1}</span>

                            <div className="field-grid">
                                <div className="field">
                                    <label>Title</label>
                                    <input
                                        value={cert.title}
                                        placeholder="Problem Solving Intermediate"
                                        onChange={(e) => updateListItem("certifications", i, "title", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Issuing Organization</label>
                                    <input
                                        value={cert.issuingOrganization}
                                        placeholder="HackerRank"
                                        onChange={(e) => updateListItem("certifications", i, "issuingOrganization", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Year</label>
                                    <input
                                        value={cert.year}
                                        placeholder="2025"
                                        onChange={(e) => updateListItem("certifications", i, "year", e.target.value)}
                                    />
                                </div>
                            </div>

                            <button type="button" className="btn btn-remove" onClick={() => removeListItem("certifications", i)}>
                                Remove Certification
                            </button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-add" onClick={() => addListItem("certifications", EMPTY_CERT)}>
                        + Add Certification
                    </button>
                </section>

                {/* ACHIEVEMENTS */}
                <section className="section">
                    <h1 className="section-heading">Honors & Achievements</h1>
                    {resume.achievements.map((achievement, i) => (
                        <div className="entry-card" key={i}>
                            <span className="entry-label">Achievement {i + 1}</span>

                            <div className="field-grid">
                                <div className="field">
                                    <label>Title</label>
                                    <input
                                        value={achievement.title}
                                        placeholder="Top 10 Finalist – Onelab Ventures AI Hackathon"
                                        onChange={(e) => updateListItem("achievements", i, "title", e.target.value)}
                                    />
                                </div>
                                <div className="field">
                                    <label>Year <span className="field-optional">(optional)</span></label>
                                    <input
                                        value={achievement.year}
                                        placeholder="2026"
                                        onChange={(e) => updateListItem("achievements", i, "year", e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="field wide">
                                <label>Extra Information <span className="field-optional">(optional)</span></label>
                                <textarea
                                    value={achievement.extraInformation}
                                    placeholder="150+ teams nationally"
                                    rows={2}
                                    onChange={(e) => updateListItem("achievements", i, "extraInformation", e.target.value)}
                                />
                            </div>

                            <button type="button" className="btn btn-remove" onClick={() => removeListItem("achievements", i)}>
                                Remove Achievement
                            </button>
                        </div>
                    ))}
                    <button type="button" className="btn btn-add" onClick={() => addListItem("achievements", EMPTY_ACHIEVEMENT)}>
                        + Add Achievement
                    </button>
                </section>

                {/* DOWNLOAD */}
                <div className="download-bar">
                    <PDFDownloadLink
                        className="btn btn-download"
                        document={<ResumePDF resume={resume} />}
                        fileName="resume.pdf"
                        style={{ color: "white" }}
                    >
                        {({ loading }) => (loading ? "Generating PDF…" : "Download Resume")}
                    </PDFDownloadLink>
                </div>

            </form>
        </div>
    );
};

export default ResumeMaker;