import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContactForm } from "@/hooks/use-contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  surname: z.string().min(2, "Surname must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutate, isPending, error } = useSubmitContactForm();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    mutate(
      { data },
      {
        onSuccess: () => {
          setIsSuccess(true);
          reset();
          // Hide success message after 5 seconds
          setTimeout(() => setIsSuccess(false), 5000);
        },
      }
    );
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-background pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Contact Info Side */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-12"
        >
          <div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Inquire
            </h1>
            <p className="text-muted-foreground font-light leading-relaxed max-w-md">
              For pricing, availability, and private viewings of the Solera 32, please contact our team.
            </p>
          </div>

          <div className="space-y-8 pt-8 border-t border-border">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Direct Inquiries</h3>
              <a href="mailto:info@solerayachts.com" className="text-xl font-display hover:opacity-70 transition-opacity">
                info@solerayachts.com
              </a>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Telephone</h3>
              <a href="tel:+905327684026" className="text-xl font-display hover:opacity-70 transition-opacity">
                +90 532 768 40 26
              </a>
            </div>
          </div>
        </motion.div>

        {/* Form Side */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-card p-8 md:p-12"
        >
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3 className="font-display text-2xl">Inquiry Received</h3>
              <p className="text-muted-foreground">Thank you for your interest. A representative will contact you shortly.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2 relative">
                  <Label htmlFor="name">First Name</Label>
                  <Input 
                    id="name" 
                    {...register("name")} 
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && <span className="absolute -bottom-5 left-0 text-[10px] text-destructive">{errors.name.message}</span>}
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="surname">Last Name</Label>
                  <Input 
                    id="surname" 
                    {...register("surname")} 
                    className={errors.surname ? "border-destructive" : ""}
                  />
                  {errors.surname && <span className="absolute -bottom-5 left-0 text-[10px] text-destructive">{errors.surname.message}</span>}
                </div>
              </div>

              <div className="space-y-2 relative">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  {...register("email")} 
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && <span className="absolute -bottom-5 left-0 text-[10px] text-destructive">{errors.email.message}</span>}
              </div>

              <div className="space-y-2 relative">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  {...register("message")} 
                  className={errors.message ? "border-destructive" : ""}
                />
                {errors.message && <span className="absolute -bottom-5 left-0 text-[10px] text-destructive">{errors.message.message}</span>}
              </div>

              {error && (
                <div className="p-3 bg-destructive/10 text-destructive text-sm">
                  {error.error?.error || "An error occurred. Please try again."}
                </div>
              )}

              <Button type="submit" disabled={isPending} className="w-full mt-4">
                {isPending ? "Submitting..." : "Send Inquiry"}
              </Button>
            </form>
          )}
        </motion.div>

      </div>
    </div>
  );
}
