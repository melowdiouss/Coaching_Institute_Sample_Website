'use client';

import { FormField, TextareaField, SelectField } from '@/components/molecules/FormField';
import { Button } from '@/components/atoms/Button';
import { Mail, Phone } from 'lucide-react';

export function ContactForm() {
  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="First Name"
          placeholder="John"
          required
        />
        <FormField
          label="Last Name"
          placeholder="Doe"
          required
        />
      </div>
      <FormField
        label="Email Address"
        type="email"
        placeholder="john.doe@example.com"
        required
        leftIcon={<Mail className="w-5 h-5" />}
      />
      <FormField
        label="Phone Number"
        type="tel"
        placeholder="+91 98765 43210"
        required
        leftIcon={<Phone className="w-5 h-5" />}
      />
      <SelectField
        label="Course Interest"
        placeholder="Select a course"
        options={[
          { value: '', label: 'Select a course', disabled: true },
          { value: 'jee-advanced', label: 'JEE Advanced Program' },
          { value: 'jee-main', label: 'JEE Main Program' },
          { value: 'neet', label: 'NEET Medical Program' },
          { value: 'foundation', label: 'Foundation Course' },
          { value: 'olympiads', label: 'Olympiad Excellence' },
          { value: 'integrated', label: 'Integrated Program' },
          { value: 'other', label: 'Other / Not Sure' },
        ]}
      />
      <TextareaField
        label="Message"
        placeholder="Tell us about your query, preferred batch timing, or any specific requirements..."
        rows={5}
      />
      <Button variant="primary" size="lg" fullWidth type="submit" className="pt-2">
        Send Message
      </Button>
    </form>
  );
}