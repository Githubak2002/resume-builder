import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    fontSize: 10,
    fontFamily: "Helvetica",
  },
  sidebar: {
    width: "35%",
    backgroundColor: "#7c3aed",
    color: "#fff",
    padding: 24,
  },
  main: {
    width: "65%",
    padding: 24,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  contact: {
    fontSize: 9,
    marginBottom: 4,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  sidebarSection: {
    marginBottom: 12,
  },
  skillItem: {
    fontSize: 9,
    marginBottom: 3,
    paddingLeft: 8,
  },
  mainSection: {
    marginBottom: 14,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 2,
    color: "#7c3aed",
  },
  company: {
    fontSize: 9,
    color: "#666",
    marginBottom: 4,
  },
  text: {
    fontSize: 10,
    marginBottom: 4,
    lineHeight: 1.4,
  },
  bullet: {
    fontSize: 9,
    marginLeft: 12,
    marginBottom: 2,
  },
});

export const CreativePDF = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        <Text style={styles.name}>{data.personalInfo.fullName}</Text>
        <Text style={styles.contact}>{data.personalInfo.email}</Text>
        <Text style={styles.contact}>{data.personalInfo.phone}</Text>
        <Text style={styles.contact}>{data.personalInfo.location}</Text>

        {data.skills.length > 0 && (
          <View style={styles.sidebarSection}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {data.skills.map((skill, idx) => (
              <Text key={idx} style={styles.skillItem}>• {skill}</Text>
            ))}
          </View>
        )}

        {data.education.length > 0 && (
          <View style={styles.sidebarSection}>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu, idx) => (
              <View key={idx} style={{ marginBottom: 8 }}>
                <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 2 }}>
                  {edu.degree}
                </Text>
                <Text style={{ fontSize: 9, opacity: 0.9 }}>{edu.school}</Text>
                <Text style={{ fontSize: 9, opacity: 0.9 }}>{edu.graduationDate}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        {data.professionalSummary && (
          <View style={styles.mainSection}>
            <Text style={[styles.sectionTitle, { color: "#7c3aed" }]}>
              Professional Summary
            </Text>
            <Text style={styles.text}>{data.professionalSummary}</Text>
          </View>
        )}

        {data.workExperience.length > 0 && (
          <View style={styles.mainSection}>
            <Text style={[styles.sectionTitle, { color: "#7c3aed" }]}>
              Work Experience
            </Text>
            {data.workExperience.map((job, idx) => (
              <View key={idx} style={{ marginBottom: 12 }}>
                <Text style={styles.jobTitle}>{job.position}</Text>
                <Text style={styles.company}>
                  {job.company} • {job.startDate} - {job.endDate}
                </Text>
                {job.bulletPoints.map((point, i) => (
                  <Text key={i} style={styles.bullet}>• {point}</Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {data.projects.length > 0 && (
          <View style={styles.mainSection}>
            <Text style={[styles.sectionTitle, { color: "#7c3aed" }]}>Projects</Text>
            {data.projects.map((project, idx) => (
              <View key={idx} style={{ marginBottom: 8 }}>
                <Text style={styles.jobTitle}>{project.title}</Text>
                <Text style={styles.text}>{project.description}</Text>
              {project.technologies.length > 0 && (
                <Text style={styles.company}>Technologies: {project.technologies.join(", ")}</Text>
              )}
              </View>
            ))}
          </View>
        )}
      </View>
    </Page>
  </Document>
);
