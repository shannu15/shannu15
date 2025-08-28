"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Section } from "./ui/section";
import { siteConfig } from "@/data/site";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    // For demo: open email client. Can be replaced with an API route.
    const mailto = `mailto:${siteConfig.email}?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
      data.name
    )}&body=${encodeURIComponent(data.message + "\n\nFrom: " + data.email)}`;
    window.location.href = mailto;
    reset();
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <p className="text-foreground/80">
            For opportunities, collaborations, or questions, feel free to reach out.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={`mailto:${siteConfig.email}`} className="hover:underline">
              {siteConfig.email}
            </a>
            <div className="flex gap-4">
              <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover:underline">
                GitHub
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            {...register("name")}
            placeholder="Name"
            className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-foreground/20"
          />
          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-foreground/20"
          />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          <textarea
            {...register("message")}
            rows={5}
            placeholder="Message"
            className="w-full rounded-xl border border-black/10 dark:border-white/15 bg-transparent px-4 py-3 outline-none focus:ring-2 focus:ring-foreground/20"
          />
          {errors.message && (
            <p className="text-xs text-red-500">{errors.message.message}</p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-foreground text-background text-sm px-5 py-3 hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? "Sending…" : isSubmitSuccessful ? "Sent" : "Send"}
          </button>
        </form>
      </div>
    </Section>
  );
}

