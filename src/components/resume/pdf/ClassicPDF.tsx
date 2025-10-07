import { Document, Page, Text, View, StyleSheet, Font } from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 11,
    fontFamily: "Times-Roman",
  },
  header: {
    marginBottom: 24,
    textAlign: "center",
    borderBottom: "1pt solid #000",
    paddingBottom: 12,
  },
  name: {
    fontSize: 28,
    marginBottom: 8,
  },
  contact: {
    fontSize: 10,
    marginBottom: 2,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  text: {
    marginBottom: 4,
    lineHeight: 1.5,
    textAlign: "justify",
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 2,
  },
  company: {
    fontSize: 10,
    fontStyle: "italic",
    marginBottom: 4,
  },
  bullet: {
    fontSize: 10,
    marginLeft: 16,
    marginBottom: 2,
  },
  skillsList: {
    fontSize: 10,
    lineHeight: 1.5,
  },
});

export const ClassicPDF = ({ data }: { data: ResumeData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.personalInfo.fullName}</Text>
        <Text style={styles.contact}>
          {data.personalInfo.email} • {data.personalInfo.phone}
        </Text>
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
                {job.company}, {job.startDate} - {job.endDate}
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
                {edu.school}, Graduated {edu.graduationDate}
              </Text>
            </View>
          ))}
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <Text style={styles.skillsList}>{data.skills.join(" • ")}</Text>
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
