import { ResumeData } from "@/types/resume";
import { Mail, Phone, MapPin, Briefcase, GraduationCap, Code, FolderGit2 } from "lucide-react";

interface TemplateProps {
  data: ResumeData;
}

export const CreativeTemplate = ({ data }: TemplateProps) => {
  return (
    <div className="bg-white text-black min-h-[1000px] shadow-lg flex">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-gradient-to-b from-purple-600 to-blue-600 text-white p-6">
        <div className="mb-8">
          <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold">
            {data.personalInfo.fullName?.[0] || "?"}
          </div>
          <h1 className="text-2xl font-bold text-center">
            {data.personalInfo.fullName || "Your Name"}
          </h1>
        </div>

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact
          </h2>
          <div className="space-y-2 text-sm">
            {data.personalInfo.email && (
              <p className="break-words">{data.personalInfo.email}</p>
            )}
            {data.personalInfo.phone && (
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {data.personalInfo.phone}
              </p>
            )}
            {data.personalInfo.location && (
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {data.personalInfo.location}
              </p>
            )}
          </div>
        </div>

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Code className="h-5 w-5" />
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 bg-white/20 rounded text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="w-2/3 p-8">
        {/* Professional Summary */}
        {data.professionalSummary && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-purple-600 mb-2">About Me</h2>
            <p className="text-gray-700">{data.professionalSummary}</p>
          </div>
        )}

        {/* Work Experience */}
        {data.workExperience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-purple-600 mb-3 flex items-center gap-2">
              <Briefcase className="h-5 w-5" />
              Experience
            </h2>
            {data.workExperience.map((exp) => (
              <div key={exp.id} className="mb-4 pl-4 border-l-2 border-purple-300">
                <div className="flex justify-between mb-1">
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <span className="text-sm text-gray-500">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p className="text-purple-600 mb-2">{exp.company}</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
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
          <div className="mb-6">
            <h2 className="text-xl font-bold text-purple-600 mb-3 flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Education
            </h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3 pl-4 border-l-2 border-purple-300">
                <h3 className="font-bold">{edu.degree}</h3>
                <p className="text-purple-600">{edu.school}</p>
                <p className="text-sm text-gray-500">{edu.graduationDate}</p>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-purple-600 mb-3 flex items-center gap-2">
              <FolderGit2 className="h-5 w-5" />
              Projects
            </h2>
            {data.projects.map((proj) => (
              <div key={proj.id} className="mb-4 pl-4 border-l-2 border-purple-300">
                <h3 className="font-bold">{proj.title}</h3>
                <p className="text-gray-700 text-sm mb-2">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
