'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateAboutMe } from '@/ai/flows/generate-about-me';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';
import { Textarea } from '../ui/textarea';

const formSchema = z.object({
  keywords: z.string().min(10, 'Please enter at least 10 characters of keywords.'),
});

type FormValues = z.infer<typeof formSchema>;

type AiState = {
  introduction?: string;
  error?: string;
} | undefined;

async function aiAction(prevState: AiState, formData: FormData): Promise<AiState> {
  const keywords = formData.get('keywords') as string;
  try {
    const result = await generateAboutMe({ keywords });
    return { introduction: result.introduction };
  } catch (error) {
    return { error: 'Failed to generate introduction. Please try again.' };
  }
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? 'Generating...' : 'Generate Introduction'}
        </Button>
    )
}

export default function GenerateIntroForm() {
  const [state, formAction] = useActionState(aiAction, undefined);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      keywords: '',
    },
  });

  return (
    <Card className="w-full max-w-2xl mx-auto border-primary/20 shadow-lg shadow-primary/10">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Wand2 className="h-8 w-8 text-accent" />
          <div>
            <CardTitle className="text-2xl">AI-Powered Introduction</CardTitle>
            <CardDescription>
              Don't know what to write? Use AI to craft a professional introduction for you.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form action={formAction} className="space-y-6">
            <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Enter some keywords</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., 'React developer', '3 years experience', 'passionate about UI/UX'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SubmitButton />
          </form>
        </Form>
        {(state?.introduction || state?.error) && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Generated Introduction:</h3>
            {state.introduction && (
              <Textarea
                readOnly
                value={state.introduction}
                className="bg-muted min-h-[150px] text-foreground/90"
              />
            )}
            {state.error && <p className="text-destructive">{state.error}</p>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
