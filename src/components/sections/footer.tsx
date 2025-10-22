import Link from 'next/link';
import { socialLinks } from '@/lib/data';
import { CodeXml } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-card/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <CodeXml className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">PixelFlux</span>
        </div>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} PixelFlux. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <Link key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit my ${name} profile`}>
              <Icon className="h-6 w-6 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
