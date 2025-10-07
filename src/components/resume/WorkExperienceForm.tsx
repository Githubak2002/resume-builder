import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { WorkExperience } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

interface WorkExperienceFormProps {
  data: WorkExperience[];
  onChange: (data: WorkExperience[]) => void;
}

export const WorkExperienceForm = ({ data, onChange }: WorkExperienceFormProps) => {
  const addExperience = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        current: false,
        bulletPoints: [""],
      },
    ]);
  };

  const removeExperience = (id: string) => {
    onChange(data.filter((exp) => exp.id !== id));
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: any) => {
    onChange(
      data.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };

  const addBulletPoint = (id: string) => {
    onChange(
      data.map((exp) =>
        exp.id === id ? { ...exp, bulletPoints: [...exp.bulletPoints, ""] } : exp
      )
    );
  };

  const updateBulletPoint = (id: string, index: number, value: string) => {
    onChange(
      data.map((exp) =>
        exp.id === id
          ? {
              ...exp,
              bulletPoints: exp.bulletPoints.map((bp, i) => (i === index ? value : bp)),
            }
          : exp
      )
    );
  };

  const removeBulletPoint = (id: string, index: number) => {
    onChange(
      data.map((exp) =>
        exp.id === id
          ? { ...exp, bulletPoints: exp.bulletPoints.filter((_, i) => i !== index) }
          : exp
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Work Experience</h3>
        <Button onClick={addExperience} size="sm" variant="outline">
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

      {data.map((exp, idx) => (
        <div key={exp.id} className="p-4 border rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Experience {idx + 1}</span>
            <Button
              onClick={() => removeExperience(exp.id)}
              size="sm"
              variant="ghost"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Company</Label>
              <Input
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                placeholder="Company Name"
              />
            </div>
            <div className="space-y-2">
              <Label>Position</Label>
              <Input
                value={exp.position}
                onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                placeholder="Job Title"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Start Date</Label>
              <Input
                type="month"
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>End Date</Label>
              <Input
                type="month"
                value={exp.endDate}
                onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                disabled={exp.current}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              checked={exp.current}
              onCheckedChange={(checked) =>
                updateExperience(exp.id, "current", checked)
              }
            />
            <Label>I currently work here</Label>
          </div>

          <div className="space-y-2">
            <Label>Responsibilities</Label>
            {exp.bulletPoints.map((bullet, bulletIdx) => (
              <div key={bulletIdx} className="flex gap-2">
                <Textarea
                  value={bullet}
                  onChange={(e) =>
                    updateBulletPoint(exp.id, bulletIdx, e.target.value)
                  }
                  placeholder="Describe your responsibility..."
                  rows={2}
                />
                {exp.bulletPoints.length > 1 && (
                  <Button
                    onClick={() => removeBulletPoint(exp.id, bulletIdx)}
                    size="sm"
                    variant="ghost"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button
              onClick={() => addBulletPoint(exp.id)}
              size="sm"
              variant="outline"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Bullet Point
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};
