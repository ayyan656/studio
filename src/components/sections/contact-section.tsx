import ContactForm from '@/components/contact-form';

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center justify-center gap-4 text-center">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get in Touch</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have a project in mind, a question, or just want to say hi? My inbox is always open.
            </p>
          </div>
          <div className="mx-auto w-full max-w-lg">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
