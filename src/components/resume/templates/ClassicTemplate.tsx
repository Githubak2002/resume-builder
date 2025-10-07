import { ResumeData } from "@/types/resume";

interface TemplateProps {
  data: ResumeData;
}

export const ClassicTemplate = ({ data }: TemplateProps) => {
  return (
    <div className="bg-white text-black p-8 min-h-[1000px] shadow-lg font-serif">
      {/* Header */}
      <div className="text-center border-b-2 border-black pb-4 mb-6">
        <h1 className="text-3xl font-bold mb-3">
          {data.personalInfo.fullName || "Your Name"}
        </h1>
        <div className="text-sm space-x-3">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Professional Summary */}
      {data.professionalSummary && (
        <div className="mb-5">
          <h2 className="text-lg font-bold uppercase border-b border-black mb-2">
            Professional Summary
          </h2>
          <p className="text-gray-800">{data.professionalSummary}</p>
        </div>
      )}

      {/* Work Experience */}
      {data.workExperience.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold uppercase border-b border-black mb-2">
            Professional Experience
          </h2>
          {data.workExperience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between mb-1">
                <h3 className="font-bold">{exp.position}</h3>
                <span className="text-sm italic">
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </span>
              </div>
              <p className="italic mb-2">{exp.company}</p>
              <ul className="list-disc ml-5 space-y-1">
                {exp.bulletPoints.map((bullet, idx) => (
                  bullet && <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold uppercase border-b border-black mb-2">
            Education
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="italic">{edu.school}</p>
                </div>
                <span className="text-sm italic">{edu.graduationDate}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold uppercase border-b border-black mb-2">
            Skills
          </h2>
          <p>{data.skills.join(" • ")}</p>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-5">
          <h2 className="text-lg font-bold uppercase border-b border-black mb-2">
            Projects
          </h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-3">
              <h3 className="font-bold">{proj.title}</h3>
              <p className="mb-1">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <p className="text-sm italic">
                  Technologies: {proj.technologies.join(", ")}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
