import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2563eb",
  },
  contact: {
    fontSize: 10,
    color: "#666",
    marginBottom: 4,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#2563eb",
    borderBottom: "2pt solid #2563eb",
    paddingBottom: 4,
  },
  text: {
    marginBottom: 4,
    lineHeight: 1.4,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 2,
  },
  company: {
    fontSize: 10,
    color: "#666",
    marginBottom: 4,
  },
  bullet: {
    fontSize: 10,
    marginLeft: 12,
    marginBottom: 2,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skill: {
    fontSize: 10,
    backgroundColor: "#e0e7ff",
    padding: "4 8",
    borderRadius: 4,
  },
});

export const ModernPDF = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.personalInfo.fullName}</Text>
        <Text style={styles.contact}>{data.personalInfo.email}</Text>
        <Text style={styles.contact}>{data.personalInfo.phone}</Text>
        <Text style={styles.contact}>{data.personalInfo.location}</Text>
      </View>

      {data.professionalSummary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.text}>{data.professionalSummary}</Text>
        </View>
      )}

      {data.workExperience.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Work Experience</Text>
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

      {data.education.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {data.education.map((edu, idx) => (
            <View key={idx} style={{ marginBottom: 8 }}>
              <Text style={styles.jobTitle}>{edu.degree}</Text>
              <Text style={styles.company}>
                {edu.school} • {edu.graduationDate}
              </Text>
            </View>
          ))}
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={styles.skillsContainer}>
            {data.skills.map((skill, idx) => (
              <Text key={idx} style={styles.skill}>{skill}</Text>
            ))}
          </View>
        </View>
      )}

      {data.projects.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Projects</Text>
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
    </Page>
  </Document>
);
