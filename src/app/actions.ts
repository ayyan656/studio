'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

type ContactFormState = {
  success: boolean;
  error?: string;
};

export async function handleContactForm(values: z.infer<typeof contactFormSchema>): Promise<ContactFormState> {
  const parsed = contactFormSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, error: 'Invalid form data.' };
  }

  // Here you would typically send an email or save to a database.
  // For this example, we'll just log it.
  console.log('New contact form submission:');
  console.log(parsed.data);

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return { success: true };
}
