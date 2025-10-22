import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import GenerateIntroForm from '@/components/ai/generate-intro-form';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  const headshot = PlaceHolderImages.find((img) => img.id === 'headshot');

  return (
    <section id="about" className="relative w-full py-20 md:py-32 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
              John Doe
            </h1>
            <h2 className="text-2xl font-medium text-muted-foreground md:text-3xl">
              MERN Stack Developer
            </h2>
            <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I'm a passionate developer specializing in building modern web applications. With a strong foundation in the MERN stack, I transform ideas into beautiful, functional, and user-centric digital experiences. Scroll down to see my work.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#contact">Contact Me</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#projects">View Projects <ArrowDown className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {headshot && (
              <Image
                src={headshot.imageUrl}
                alt={headshot.description}
                width={400}
                height={400}
                className="rounded-full object-cover border-4 border-primary shadow-lg"
                data-ai-hint={headshot.imageHint}
              />
            )}
          </div>
        </div>
        <div className="mt-20 md:mt-32">
          <GenerateIntroForm />
        </div>
      </div>
    </section>
  );
}
