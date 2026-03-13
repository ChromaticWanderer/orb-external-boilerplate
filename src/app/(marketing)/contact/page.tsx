import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo/metadata";
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { IconMail, IconMapPin, IconPhone } from "@tabler/icons-react";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Get in touch with our team. We'd love to hear from you.",
});

const contactInfo = [
  {
    icon: IconMail,
    title: "Email",
    description: "hello@example.com",
  },
  {
    icon: IconPhone,
    title: "Phone",
    description: "+1 (555) 123-4567",
  },
  {
    icon: IconMapPin,
    title: "Office",
    description: "123 Main Street, City, Country",
  },
];

export default function ContactPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
            Contact
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Get in touch
          </h1>
          <p className="text-lg text-muted-foreground">
            Have a question or want to learn more? Fill out the form below and
            we&apos;ll get back to you shortly.
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-1">
              {contactInfo.map((item) => (
                <Card key={item.title}>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 md:p-8">
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
