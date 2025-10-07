import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types/resume";
import { Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

interface ProjectsFormProps {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export const ProjectsForm = ({ data, onChange }: ProjectsFormProps) => {
  const [techInputs, setTechInputs] = useState<{ [key: string]: string }>({});

  const addProject = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        title: "",
        description: "",
        technologies: [],
      },
    ]);
  };

  const removeProject = (id: string) => {
    onChange(data.filter((proj) => proj.id !== id));
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    onChange(data.map((proj) => (proj.id === id ? { ...proj, [field]: value } : proj)));
  };

  const addTechnology = (projectId: string) => {
    const tech = techInputs[projectId]?.trim();
    if (!tech) return;

    const project = data.find((p) => p.id === projectId);
    if (project && !project.technologies.includes(tech)) {
      updateProject(projectId, "technologies", [...project.technologies, tech]);
      setTechInputs({ ...techInputs, [projectId]: "" });
    }
  };

  const removeTechnology = (projectId: string, tech: string) => {
    const project = data.find((p) => p.id === projectId);
    if (project) {
      updateProject(
        projectId,
        "technologies",
        project.technologies.filter((t) => t !== tech)
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Projects</h3>
        <Button onClick={addProject} size="sm" variant="outline">
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

      {data.map((proj, idx) => (
        <div key={proj.id} className="p-4 border rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Project {idx + 1}</span>
            <Button
              onClick={() => removeProject(proj.id)}
              size="sm"
              variant="ghost"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>

          <div className="space-y-2">
            <Label>Project Title</Label>
            <Input
              value={proj.title}
              onChange={(e) => updateProject(proj.id, "title", e.target.value)}
              placeholder="Project Name"
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={proj.description}
              onChange={(e) => updateProject(proj.id, "description", e.target.value)}
              placeholder="Describe the project and your contributions..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Technologies</Label>
            <div className="flex gap-2">
              <Input
                value={techInputs[proj.id] || ""}
                onChange={(e) =>
                  setTechInputs({ ...techInputs, [proj.id]: e.target.value })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTechnology(proj.id);
                  }
                }}
                placeholder="e.g., React, Node.js"
              />
              <Button onClick={() => addTechnology(proj.id)} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {proj.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                  <button
                    onClick={() => removeTechnology(proj.id, tech)}
                    className="ml-2 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
