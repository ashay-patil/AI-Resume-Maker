import React from "react";
import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Link
} from "@react-pdf/renderer";

const styles = StyleSheet.create({

    page: {
        paddingTop: 40,
        paddingBottom: 40,
        paddingHorizontal: 50,
        fontFamily: "Helvetica",
        fontSize: 10,
        color: "#1a1a1a",
        lineHeight: 1.35
    },

    // ---------- HEADER ----------

    name: {
        fontSize: 24,
        fontFamily: "Helvetica-Bold",
        textAlign: "center",
        letterSpacing: 1,
        marginBottom: 6,
        padding: 10,
    },

    contactLine: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        fontSize: 9.5,
        color: "#1a1a1a",
        marginBottom: 10
    },

    contactText: {
        fontSize: 9.5
    },

    contactSeparator: {
        fontSize: 9.5,
        marginHorizontal: 5,
        color: "#1a1a1a"
    },

    link: {
        color: "#2952a3",
        textDecoration: "none",
        fontSize: 9.5
    },

    // ---------- SECTIONS ----------

    section: {
        marginTop: 10
    },

    sectionTitle: {
        fontSize: 11,
        fontFamily: "Helvetica-Bold",
        letterSpacing: 0.5,
        borderBottomWidth: 1,
        borderBottomColor: "#1a1a1a",
        paddingBottom: 3,
        marginBottom: 7,
        textTransform: "uppercase"
    },

    summary: {
        fontSize: 10,
        lineHeight: 1.4,
        textAlign: "justify"
    },

    // ---------- SKILLS ----------

    skillRow: {
        flexDirection: "row",
        marginBottom: 3
    },

    skillTitle: {
        width: 115,
        fontFamily: "Helvetica-Bold",
        fontSize: 9.5
    },

    skillText: {
        flex: 1,
        fontSize: 9.5,
        lineHeight: 1.35
    },

    // ---------- ITEM BLOCKS ----------

    item: {
        marginBottom: 8
    },

    itemHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start"
    },

    itemTitle: {
        fontSize: 10,
        fontFamily: "Helvetica-Bold",
        flex: 1,
        paddingRight: 8
    },

    itemRight: {
        fontSize: 9,
        color: "#333",
        textAlign: "right",
        flexShrink: 0
    },

    // Italic tech stack line
    itemSubTitle: {
        fontSize: 9,
        fontFamily: "Helvetica-Oblique",
        color: "#333",
        marginTop: 1,
        marginBottom: 3
    },

    bulletRow: {
        flexDirection: "row",
        marginTop: 2,
        paddingLeft: 4
    },

    bulletPoint: {
        width: 10,
        fontSize: 9.5
    },

    bulletText: {
        flex: 1,
        fontSize: 9.5,
        lineHeight: 1.4
    },

    subBulletRow: {
        flexDirection: "row",
        marginTop: 2,
        paddingLeft: 16
    },

    subBulletPoint: {
        width: 10,
        fontSize: 9
    },

    subBulletText: {
        flex: 1,
        fontSize: 9,
        color: "#333",
        lineHeight: 1.35
    }
});

// Handles responsibility / description:
// accepts a plain string (newline or sentence-separated) OR an array.
const toBullets = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value.map((v) => v.trim()).filter(Boolean);
    return value
        .split(/\r?\n|(?<=[.;])\s*(?=[A-Z•\-])/)
        .map((v) => v.replace(/^[•\-]\s*/, "").trim())
        .filter(Boolean);
};

// Handles comma-separated fields (technologiesUsed, skills):
// accepts a plain comma-separated string OR an array.
const toList = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
    return String(value).split(",").map((v) => v.trim()).filter(Boolean);
};

const BulletList = ({ items }) => (
    <>
        {items.map((line, i) => (
            <View style={styles.bulletRow} key={i}>
                <Text style={styles.bulletPoint}>•</Text>
                <Text style={styles.bulletText}>{line}</Text>
            </View>
        ))}
    </>
);

const SubBulletList = ({ items }) => (
    <>
        {items.map((line, i) => (
            <View style={styles.subBulletRow} key={i}>
                <Text style={styles.subBulletPoint}>◦</Text>
                <Text style={styles.subBulletText}>{line}</Text>
            </View>
        ))}
    </>
);

// Renders items separated by " | " on a single centred line.
// Each part can be a plain string or a React-PDF element (Link).
const PipedLine = ({ parts }) => {
    const visible = parts.filter(Boolean);
    return (
        <View style={styles.contactLine}>
            {visible.map((part, i) => (
                <React.Fragment key={i}>
                    {typeof part === "string"
                        ? <Text style={styles.contactText}>{part}</Text>
                        : part
                    }
                    {i < visible.length - 1 && (
                        <Text style={styles.contactSeparator}>|</Text>
                    )}
                </React.Fragment>
            ))}
        </View>
    );
};

const ResumePDF = ({ resume }) => {
    const personal = resume.personalInformation;

    const contactNodes = [
        personal.phoneNumber,
        personal.email,
        personal.linkedIn  && <Link src={personal.linkedIn}  style={styles.link}>LinkedIn</Link>,
        personal.gitHub    && <Link src={personal.gitHub}    style={styles.link}>Github</Link>,
        personal.portfolio && <Link src={personal.portfolio} style={styles.link}>Portfolio</Link>,
        personal.location
    ].filter(Boolean);

    return (
        <Document>
            <Page size="A4" style={styles.page}>

                {/* NAME */}
                <Text style={styles.name}>{personal.fullName}</Text>

                {/* CONTACT + LINKS */}
                {contactNodes.length > 0 && <PipedLine parts={contactNodes} />}

                {/* SUMMARY */}
                {resume.summary && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Summary</Text>
                        <Text style={styles.summary}>{resume.summary}</Text>
                    </View>
                )}

                {/* EDUCATION */}
                {resume.education?.filter(e => e.degree || e.university).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Education</Text>
                        {resume.education.map((edu, i) => (
                            <View style={styles.item} key={i} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>
                                        {[edu.university, edu.degree].filter(Boolean).join(" – ")}
                                    </Text>
                                    <Text style={styles.itemRight}>
                                        {[edu.graduationYear, edu.location].filter(Boolean).join("  ")}
                                    </Text>
                                </View>
                                {edu.cgpa && (
                                    <SubBulletList items={[`CGPA: ${edu.cgpa}`]} />
                                )}
                            </View>
                        ))}
                    </View>
                )}

                {/* EXPERIENCE */}
                {resume.experience?.filter(e => e.company || e.jobTitle).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Experience</Text>
                        {resume.experience.map((exp, i) => (
                            <View style={styles.item} key={i} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>
                                        {[exp.company, exp.location].filter(Boolean).join(", ")}
                                        {exp.jobTitle ? ` - ${exp.jobTitle}` : ""}
                                    </Text>
                                    <Text style={styles.itemRight}>{exp.duration}</Text>
                                </View>
                                <BulletList items={toBullets(exp.responsibility)} />
                            </View>
                        ))}
                    </View>
                )}

                {/* PROJECTS */}
                {resume.projects?.filter(p => p.title).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Projects</Text>
                        {resume.projects.map((project, i) => {
                            // support both field names: githubLink (form) and link (AI)
                            const href = project.githubLink || project.link || "";
                            const techs = toList(project.technologiesUsed);
                            return (
                                <View style={styles.item} key={i} wrap={false}>
                                    <View style={styles.itemHeader}>
                                        <Text style={styles.itemTitle}>
                                            {project.title}
                                            {href ? "  [Link: " : ""}
                                            {href
                                                ? <Link src={href} style={styles.link}>GitHub</Link>
                                                : null}
                                            {href ? "]" : ""}
                                        </Text>
                                    </View>
                                    {techs.length > 0 && (
                                        <Text style={styles.itemSubTitle}>
                                            Tech Stack: {techs.join(", ")}
                                        </Text>
                                    )}
                                    <BulletList items={toBullets(project.description)} />
                                </View>
                            );
                        })}
                    </View>
                )}

                {/* SKILLS */}
                {(
                    toList(resume.skills.programmingLanguages).length > 0 ||
                    toList(resume.skills.development).length > 0 ||
                    toList(resume.skills.databaseAndCloud).length > 0 ||
                    toList(resume.skills.otherSkills).length > 0
                ) && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Skills</Text>

                        {toList(resume.skills.programmingLanguages).length > 0 && (
                            <View style={styles.skillRow}>
                                <Text style={styles.skillTitle}>Languages</Text>
                                <Text style={styles.skillText}>
                                    {toList(resume.skills.programmingLanguages).join(", ")}
                                </Text>
                            </View>
                        )}
                        {toList(resume.skills.development).length > 0 && (
                            <View style={styles.skillRow}>
                                <Text style={styles.skillTitle}>Web Development</Text>
                                <Text style={styles.skillText}>
                                    {toList(resume.skills.development).join(", ")}
                                </Text>
                            </View>
                        )}
                        {toList(resume.skills.databaseAndCloud).length > 0 && (
                            <View style={styles.skillRow}>
                                <Text style={styles.skillTitle}>Database & Cloud</Text>
                                <Text style={styles.skillText}>
                                    {toList(resume.skills.databaseAndCloud).join(", ")}
                                </Text>
                            </View>
                        )}
                        {toList(resume.skills.otherSkills).length > 0 && (
                            <View style={styles.skillRow}>
                                <Text style={styles.skillTitle}>Tools & Others</Text>
                                <Text style={styles.skillText}>
                                    {toList(resume.skills.otherSkills).join(", ")}
                                </Text>
                            </View>
                        )}
                    </View>
                )}

                {/* CERTIFICATIONS */}
                {resume.certifications?.filter(c => c.title).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Certifications</Text>
                        <BulletList
                            items={resume.certifications
                                .filter(c => c.title)
                                .map((cert) =>
                                    [cert.title, cert.issuingOrganization].filter(Boolean).join(" – ") +
                                    (cert.year ? ` (${cert.year})` : "")
                                )}
                        />
                    </View>
                )}

                {/* HONORS AND ACHIEVEMENTS */}
                {resume.achievements?.filter(a => a.title).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Honors and Achievements</Text>
                        <BulletList
                            items={resume.achievements
                                .filter(a => a.title)
                                .map((a) =>
                                    a.title +
                                    (a.extraInformation ? ` – ${a.extraInformation}` : "") +
                                    (a.year ? ` (${a.year})` : "")
                                )}
                        />
                    </View>
                )}

            </Page>
        </Document>
    );
};

export default ResumePDF;