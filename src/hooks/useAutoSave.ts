import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { ResumeData } from "@/types/resume";
import { useToast } from "@/hooks/use-toast";

export const useAutoSave = (resumeData: ResumeData, resumeId: string | undefined) => {
  const { toast } = useToast();
  const timeoutRef = useRef<NodeJS.Timeout>();
  const lastSavedRef = useRef<string>("");

  useEffect(() => {
    const currentData = JSON.stringify(resumeData);
    
    // Don't save if data hasn't changed or if there's no resumeId
    if (currentData === lastSavedRef.current || !resumeId) {
      return;
    }

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout for auto-save (2 seconds after last change)
    timeoutRef.current = setTimeout(async () => {
      try {
        const { error } = await supabase
          .from("resumes")
          .update({
            title: resumeData.title,
            template: resumeData.template,
            personal_info: resumeData.personalInfo as any,
            professional_summary: resumeData.professionalSummary,
            work_experience: resumeData.workExperience as any,
            education: resumeData.education as any,
            skills: resumeData.skills as any,
            projects: resumeData.projects as any,
          })
          .eq("id", resumeId);

        if (error) throw error;

        lastSavedRef.current = currentData;
        toast({
          title: "Auto-saved",
          description: "Your changes have been saved",
          duration: 2000,
        });
      } catch (error: any) {
        console.error("Auto-save error:", error);
        toast({
          title: "Save failed",
          description: error.message,
          variant: "destructive",
        });
      }
    }, 2000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [resumeData, resumeId, toast]);
};
