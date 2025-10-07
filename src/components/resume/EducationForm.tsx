import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Education } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

interface EducationFormProps {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export const EducationForm = ({ data, onChange }: EducationFormProps) => {
  const addEducation = () => {
    onChange([
      ...data,
      {
        id: crypto.randomUUID(),
        school: "",
        degree: "",
        graduationDate: "",
      },
    ]);
  };

  const removeEducation = (id: string) => {
    onChange(data.filter((edu) => edu.id !== id));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange(data.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Education</h3>
        <Button onClick={addEducation} size="sm" variant="outline">
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

      {data.map((edu, idx) => (
        <div key={edu.id} className="p-4 border rounded-lg space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Education {idx + 1}</span>
            <Button
              onClick={() => removeEducation(edu.id)}
              size="sm"
              variant="ghost"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>

          <div className="space-y-2">
            <Label>School</Label>
            <Input
              value={edu.school}
              onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
              placeholder="University Name"
            />
          </div>

          <div className="space-y-2">
            <Label>Degree</Label>
            <Input
              value={edu.degree}
              onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
              placeholder="Bachelor of Science in Computer Science"
            />
          </div>

          <div className="space-y-2">
            <Label>Graduation Date</Label>
            <Input
              type="month"
              value={edu.graduationDate}
              onChange={(e) =>
                updateEducation(edu.id, "graduationDate", e.target.value)
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
};
