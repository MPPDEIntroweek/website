
import ContentBox from "@/components/ContentBox";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, GraduationCap } from "lucide-react";

const Information = () => {
  const studentServices = [
    { name: "Student Portal", url: "https://www.chalmers.se/en/education/your-studies/" },
    { name: "Ladok (Grades)", url: "https://www.student.ladok.se/student/app/studentwebb/" },
    { name: "University Admissions", url: "https://www.universityadmissions.se/intl/start" },
  ];

  const studyTools = [
    "Canvas - Learning Management System",
    "Chalmers Student App",
    "Library Services & Study Spaces",
    "IT Support & Student Accounts",
    "Academic Writing Support",
    "Career Services",
  ];

  return (
    <div className="space-y-6">
      <ContentBox>
        <div className="text-center mb-6">
          <h1 className="text-3xl font-inter font-bold text-card-foreground mb-4">Student Information</h1>
          <p className="text-lg text-card-foreground leading-relaxed">
            Essential information and resources for your studies at Chalmers University of Technology.
          </p>
        </div>
      </ContentBox>

      <ContentBox title="About Chalmers University of Technology">
        <div className="flex items-start space-x-3">
          <GraduationCap className="w-6 h-6 text-card-foreground mt-1" />
          <div>
            <p className="text-card-foreground leading-relaxed mb-4">
              Chalmers University of Technology is a Swedish university located in Gothenburg that focuses on 
              research and education in technology, natural science, architecture, maritime and other 
              management areas. Chalmers is well-known for its strong industry connections and innovative 
              research programs.
            </p>
            <p className="text-card-foreground leading-relaxed">
              As a Product Development student, you'll be part of a prestigious program that combines 
              engineering excellence with practical industry applications, preparing you for leadership 
              roles in technology and innovation.
            </p>
          </div>
        </div>
      </ContentBox>

      <ContentBox title="Essential Student Services">
        <div className="space-y-3">
          {studentServices.map((service, index) => (
            <Button 
              key={index}
              variant="outline" 
              className="w-full justify-start"
              asChild
            >
              <a href={service.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                {service.name}
              </a>
            </Button>
          ))}
        </div>
      </ContentBox>

      <ContentBox title="Study Tools & Resources">
        <div className="flex items-start space-x-3">
          <BookOpen className="w-6 h-6 text-card-foreground mt-1" />
          <div className="flex-1">
            <h3 className="font-inter font-semibold text-card-foreground mb-3">Available Services</h3>
            <ul className="space-y-2">
              {studyTools.map((tool, index) => (
                <li key={index} className="text-card-foreground text-sm flex items-center">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ContentBox>

      <ContentBox title="Quick Links">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Button variant="outline" className="justify-start" asChild>
            <a href="https://www.chalmers.se/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Chalmers Main Website
            </a>
          </Button>
          <Button variant="outline" className="justify-start" asChild>
            <a href="https://www.chalmers.se/en/education/student-life/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Student Life & Activities
            </a>
          </Button>
          <Button variant="outline" className="justify-start" asChild>
            <a href="https://www.chalmers.se/en/education/your-studies/academic-calendar/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Academic Calendar
            </a>
          </Button>
          <Button variant="outline" className="justify-start" asChild>
            <a href="https://www.chalmers.se/en/education/programmes/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Course Catalog
            </a>
          </Button>
          <Button variant="outline" className="justify-start" asChild>
            <a href="https://www.chalmers.se/en/education/student-life/housing/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Housing Information
            </a>
          </Button>
          <Button variant="outline" className="justify-start" asChild>
            <a href="https://www.chalmers.se/en/education/student-life/international-students/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              International Students
            </a>
          </Button>
        </div>
      </ContentBox>
    </div>
  );
};

export default Information;
