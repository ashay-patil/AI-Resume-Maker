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
        paddingTop: 42,
        paddingBottom: 42,
        paddingHorizontal: 48,
        fontFamily: "Helvetica",
        fontSize: 10,
        color: "#1a1a1a",
        lineHeight: 1.35
    },


    name: {
        fontSize: 22,
        fontFamily: "Helvetica-Bold",
        textAlign: "center",
        marginBottom: 4,
        letterSpacing: 0.5
    },

    contact: {
        textAlign: "center",
        fontSize: 9.5,
        color: "#333",
        marginBottom: 2
    },

    links: {
        textAlign: "center",
        fontSize: 9.5,
        marginBottom: 12
    },

    link: {
        color: "#1a1a1a",
        textDecoration: "none"
    },

    divider: {
        marginTop: 8,
        marginBottom: 2
    },

    // ---------- SECTIONS ----------

    section: {
        marginTop: 12
    },

    sectionTitle: {
        fontSize: 11,
        fontFamily: "Helvetica-Bold",
        letterSpacing: 1,
        borderBottomWidth: 1.2,
        borderBottomColor: "#1a1a1a",
        paddingBottom: 4,
        marginBottom: 8,
        textTransform: "uppercase"
    },

    summary: {
        fontSize: 10,
        lineHeight: 1.45,
        textAlign: "justify"
    },

    // ---------- SKILLS ----------

    skillRow: {
        flexDirection: "row",
        marginBottom: 4
    },

    skillTitle: {
        width: 118,
        fontFamily: "Helvetica-Bold",
        fontSize: 9.5
    },

    skillText: {
        flex: 1,
        fontSize: 9.5,
        lineHeight: 1.4
    },

    // ---------- ITEM BLOCKS (experience / education / projects / etc.) ----------

    item: {
        marginBottom: 10
    },

    itemHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start"
    },

    itemTitle: {
        fontSize: 10.5,
        fontFamily: "Helvetica-Bold"
    },

    itemRight: {
        fontSize: 9,
        color: "#333",
        textAlign: "right"
    },

    itemSubTitle: {
        fontSize: 9.5,
        fontFamily: "Helvetica-Oblique",
        color: "#333",
        marginTop: 1,
        marginBottom: 3
    },

    bulletRow: {
        flexDirection: "row",
        marginTop: 2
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

    technologies: {
        marginTop: 4,
        fontSize: 9,
        color: "#333"
    },

    technologiesLabel: {
        fontFamily: "Helvetica-Bold"
    }
});

// Splits a responsibility/description field into clean bullet lines.
// Accepts either an array of strings or a single string that may contain
// newlines or "•"/"-" separated sentences.
const toBullets = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) {
        return value.map((v) => v.trim()).filter(Boolean);
    }
    return value
        .split(/\r?\n|(?<=[.;])\s*(?=[A-Z•-])/)
        .map((v) => v.replace(/^[•\-]\s*/, "").trim())
        .filter(Boolean);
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

const ResumePDF = ({ resume }) => {

    const personal = resume.personalInformation;

    const contactParts = [
        personal.email,
        personal.phoneNumber,
        personal.location
    ].filter(Boolean);

    return (
        <Document>
            <Page size="A4" style={styles.page}>

                {/* NAME */}
                <Text style={styles.name}>{personal.fullName}</Text>

                {/* CONTACT */}
                {contactParts.length > 0 && (
                    <Text style={styles.contact}>
                        {contactParts.join("   |   ")}
                    </Text>
                )}

                {/* LINKS */}
                {(personal.linkedIn || personal.gitHub || personal.portfolio) && (
                    <Text style={styles.links}>
                        {personal.linkedIn && (
                            <Link src={personal.linkedIn} style={styles.link}>
                                LinkedIn
                            </Link>
                        )}
                        {personal.linkedIn && (personal.gitHub || personal.portfolio) && "   |   "}
                        {personal.gitHub && (
                            <Link src={personal.gitHub} style={styles.link}>
                                GitHub
                            </Link>
                        )}
                        {personal.gitHub && personal.portfolio && "   |   "}
                        {personal.portfolio && (
                            <Link src={personal.portfolio} style={styles.link}>
                                Portfolio
                            </Link>
                        )}
                    </Text>
                )}

                {/* SUMMARY */}
                {resume.summary && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Summary</Text>
                        <Text style={styles.summary}>{resume.summary}</Text>
                    </View>
                )}

                {/* SKILLS */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Skills</Text>

                    {resume.skills.programmingLanguages?.length > 0 && (
                        <View style={styles.skillRow}>
                            <Text style={styles.skillTitle}>Programming</Text>
                            <Text style={styles.skillText}>
                                {resume.skills.programmingLanguages.join(", ")}
                            </Text>
                        </View>
                    )}

                    {resume.skills.development?.length > 0 && (
                        <View style={styles.skillRow}>
                            <Text style={styles.skillTitle}>Development</Text>
                            <Text style={styles.skillText}>
                                {resume.skills.development.join(", ")}
                            </Text>
                        </View>
                    )}

                    {resume.skills.databaseAndCloud?.length > 0 && (
                        <View style={styles.skillRow}>
                            <Text style={styles.skillTitle}>Database & Cloud</Text>
                            <Text style={styles.skillText}>
                                {resume.skills.databaseAndCloud.join(", ")}
                            </Text>
                        </View>
                    )}

                    {resume.skills.otherSkills?.length > 0 && (
                        <View style={styles.skillRow}>
                            <Text style={styles.skillTitle}>Other</Text>
                            <Text style={styles.skillText}>
                                {resume.skills.otherSkills.join(", ")}
                            </Text>
                        </View>
                    )}
                </View>

                {/* EXPERIENCE */}
                {resume.experience?.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Experience</Text>

                        {resume.experience.map((exp, index) => (
                            <View style={styles.item} key={index} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>{exp.jobTitle}</Text>
                                    <Text style={styles.itemRight}>{exp.duration}</Text>
                                </View>

                                <Text style={styles.itemSubTitle}>
                                    {[exp.company, exp.location].filter(Boolean).join(" | ")}
                                </Text>

                                <BulletList items={toBullets(exp.responsibility)} />
                            </View>
                        ))}
                    </View>
                )}

                {/* EDUCATION */}
                {resume.education?.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Education</Text>

                        {resume.education.map((edu, index) => (
                            <View style={styles.item} key={index} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>{edu.degree}</Text>
                                    <Text style={styles.itemRight}>{edu.graduationYear}</Text>
                                </View>

                                <Text style={styles.itemSubTitle}>
                                    {[edu.university, edu.location].filter(Boolean).join(" | ")}
                                </Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* PROJECTS */}
                {resume.projects?.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Projects</Text>

                        {resume.projects.map((project, index) => (
                            <View style={styles.item} key={index} wrap={false}>
                                <Text style={styles.itemTitle}>{project.title}</Text>

                                <BulletList items={toBullets(project.description)} />

                                {project.technologiesUsed?.length > 0 && (
                                    <Text style={styles.technologies}>
                                        <Text style={styles.technologiesLabel}>Technologies: </Text>
                                        {project.technologiesUsed.join(", ")}
                                    </Text>
                                )}
                            </View>
                        ))}
                    </View>
                )}

                {/* CERTIFICATIONS */}
                {resume.certifications?.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Certifications</Text>

                        {resume.certifications.map((cert, index) => (
                            <View style={styles.item} key={index} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>{cert.title}</Text>
                                    <Text style={styles.itemRight}>{cert.year}</Text>
                                </View>
                                <Text style={styles.itemSubTitle}>{cert.issuingOrganization}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* ACHIEVEMENTS */}
                {resume.achievements?.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Achievements</Text>

                        {resume.achievements.map((achievement, index) => (
                            <View style={styles.item} key={index} wrap={false}>
                                <View style={styles.itemHeader}>
                                    <Text style={styles.itemTitle}>{achievement.title}</Text>
                                    <Text style={styles.itemRight}>{achievement.year}</Text>
                                </View>
                                <Text style={styles.summary}>{achievement.extraInformation}</Text>
                            </View>
                        ))}
                    </View>
                )}

            </Page>
        </Document>
    );
};

export default ResumePDF;