import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const admissionSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['male', 'female', 'other']),
  address: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  pincode: z.string().min(6, 'Valid pincode is required'),
  courseInterest: z.string().min(1, 'Please select a course'),
  preferredMode: z.enum(['online', 'offline', 'hybrid']),
  preferredBatch: z.string().optional(),
  class10Percentage: z.string().min(1, 'Class 10 percentage is required'),
  class12Percentage: z.string().optional(),
  board: z.string().min(1, 'Board is required'),
  parentName: z.string().min(1, 'Parent/Guardian name is required'),
  parentPhone: z.string().min(10, 'Parent phone is required'),
  parentEmail: z.string().email('Invalid parent email'),
  documents: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = admissionSchema.parse(body);
    
    // In a real application, you would:
    // 1. Save to database
    // 2. Generate application ID
    // 3. Send confirmation email/SMS
    // 4. Schedule admission test
    // 4. Notify admissions team
    // 5. Create student portal account
    
    console.log('Admission application:', validatedData);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const applicationId = `EDU${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    
    return NextResponse.json({
      success: true,
      message: 'Admission application submitted successfully! Our admissions team will contact you within 24 hours to schedule your admission test.',
      data: {
        applicationId,
        ...validatedData,
        submittedAt: new Date().toISOString(),
        status: 'pending',
        nextSteps: [
          'Our admissions team will review your application',
          'You will receive an email/SMS with admission test details',
          'Attend the online/offline admission test (EPAT)',
          'Attend counselling session based on test results',
          'Complete fee payment to confirm enrollment',
        ],
      },
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed', 
          details: error.issues.map(e => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }
    
    console.error('Admission application error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    );
  }
}