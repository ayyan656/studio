import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { skills } from '@/lib/data';
import { Cpu, Server, Database, BrainCircuit } from 'lucide-react';

const skillCategories = [
  { title: 'Frontend', skills: skills.frontend, icon: <Cpu className="h-6 w-6 text-primary" /> },
  { title: 'Backend', skills: skills.backend, icon: <Server className="h-6 w-6 text-primary" /> },
  { title: 'Databases & DevOps', skills: [...skills.databases, ...skills.devops], icon: <Database className="h-6 w-6 text-primary" /> },
  { title: 'AI/ML', skills: skills.ai, icon: <BrainCircuit className="h-6 w-6 text-primary" /> },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">My Skillset</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A glimpse into my technical toolbox. I'm always learning and expanding my skills.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 py-12 sm:grid-cols-2">
          {skillCategories.map((category) => (
            <Card key={category.title} className="transition-all hover:shadow-lg hover:shadow-accent/10">
              <CardHeader className="flex flex-row items-center gap-4">
                {category.icon}
                <CardTitle>{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="default" className="bg-primary/20 text-primary hover:bg-primary/30 cursor-default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
