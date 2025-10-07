import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface ProfessionalSummaryFormProps {
  data: string;
  onChange: (data: string) => void;
}

export const ProfessionalSummaryForm = ({ data, onChange }: ProfessionalSummaryFormProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Professional Summary</h3>
      
      <div className="space-y-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea
          id="summary"
          value={data}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Brief overview of your professional experience and skills..."
          rows={5}
        />
      </div>
    </div>
  );
};
