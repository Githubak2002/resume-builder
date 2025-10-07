import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { pdf } from "@react-pdf/renderer";
import { supabase } from "@/integrations/supabase/client";
import { ResumeData } from "@/types/resume";
import { useToast } from "@/hooks/use-toast";
import { useAutoSave } from "@/hooks/useAutoSave";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PersonalInfoForm } from "@/components/resume/PersonalInfoForm";
import { ProfessionalSummaryForm } from "@/components/resume/ProfessionalSummaryForm";
import { WorkExperienceForm } from "@/components/resume/WorkExperienceForm";
import { EducationForm } from "@/components/resume/EducationForm";
import { SkillsForm } from "@/components/resume/SkillsForm";
import { ProjectsForm } from "@/components/resume/ProjectsForm";
import { ModernTemplate } from "@/components/resume/templates/ModernTemplate";
import { ClassicTemplate } from "@/components/resume/templates/ClassicTemplate";
import { CreativeTemplate } from "@/components/resume/templates/CreativeTemplate";
import { ModernPDF } from "@/components/resume/pdf/ModernPDF";
import { ClassicPDF } from "@/components/resume/pdf/ClassicPDF";
import { CreativePDF } from "@/components/resume/pdf/CreativePDF";
import { ArrowLeft, FileDown } from "lucide-react";

const ResumeBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [resumeData, setResumeData] = useState<ResumeData>({
    title: "Untitled Resume",
    template: "modern",
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
    },
    professionalSummary: "",
    workExperience: [],
    education: [],
    skills: [],
    projects: [],
  });

  useAutoSave(resumeData, id);

  useEffect(() => {
    loadResume();
  }, [id]);

  const loadResume = async () => {
    if (!id) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("resumes")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      setResumeData({
        id: data.id,
        userId: data.user_id,
        title: data.title,
        template: data.template,
        personalInfo: (data.personal_info as any) || resumeData.personalInfo,
        professionalSummary: data.professional_summary || "",
        workExperience: (data.work_experience as any) || [],
        education: (data.education as any) || [],
        skills: (data.skills as any) || [],
        projects: (data.projects as any) || [],
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load resume",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const renderTemplate = () => {
    switch (resumeData.template) {
      case "classic":
        return <ClassicTemplate data={resumeData} />;
      case "creative":
        return <CreativeTemplate data={resumeData} />;
      default:
        return <ModernTemplate data={resumeData} />;
    }
  };

  const handleExportPDF = async () => {
    try {
      let doc;
      switch (resumeData.template) {
        case "classic":
          doc = <ClassicPDF data={resumeData} />;
          break;
        case "creative":
          doc = <CreativePDF data={resumeData} />;
          break;
        default:
          doc = <ModernPDF data={resumeData} />;
      }

      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${resumeData.title || "resume"}.pdf`;
      link.click();
      URL.revokeObjectURL(url);

      toast({
        title: "Success",
        description: "Resume exported as PDF",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to export PDF",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading resume...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <div className="flex items-center gap-4">
            <Select
              value={resumeData.template}
              onValueChange={(value) =>
                setResumeData({ ...resumeData, template: value })
              }
            >
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern</SelectItem>
                <SelectItem value="classic">Classic</SelectItem>
                <SelectItem value="creative">Creative</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="default" onClick={handleExportPDF}>
              <FileDown className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>
      </header>

      {/* Split View */}
      <div className="container mx-auto p-4 grid lg:grid-cols-2 gap-4 h-[calc(100vh-5rem)]">
        {/* Form Section */}
        <ScrollArea className="h-full">
          <div className="bg-card rounded-lg p-6">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="other">Other</TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-6">
                <PersonalInfoForm
                  data={resumeData.personalInfo}
                  onChange={(data) =>
                    setResumeData({ ...resumeData, personalInfo: data })
                  }
                />
                <ProfessionalSummaryForm
                  data={resumeData.professionalSummary}
                  onChange={(data) =>
                    setResumeData({ ...resumeData, professionalSummary: data })
                  }
                />
              </TabsContent>

              <TabsContent value="experience" className="space-y-6">
                <WorkExperienceForm
                  data={resumeData.workExperience}
                  onChange={(data) =>
                    setResumeData({ ...resumeData, workExperience: data })
                  }
                />
                <EducationForm
                  data={resumeData.education}
                  onChange={(data) =>
                    setResumeData({ ...resumeData, education: data })
                  }
                />
              </TabsContent>

              <TabsContent value="other" className="space-y-6">
                <SkillsForm
                  data={resumeData.skills}
                  onChange={(data) =>
                    setResumeData({ ...resumeData, skills: data })
                  }
                />
                <ProjectsForm
                  data={resumeData.projects}
                  onChange={(data) =>
                    setResumeData({ ...resumeData, projects: data })
                  }
                />
              </TabsContent>
            </Tabs>
          </div>
        </ScrollArea>

        {/* Preview Section */}
        <div className="bg-muted rounded-lg overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-4">
              {renderTemplate()}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
