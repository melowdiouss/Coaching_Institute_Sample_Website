import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = newsletterSchema.parse(body);
    
    // In a real application, you would:
    // 1. Check if email already exists
    // 2. Save to database
    // 3. Send welcome email
    // 4. Add to email marketing platform (Mailchimp, ConvertKit, etc.)
    
    console.log('Newsletter subscription:', validatedData);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to our newsletter! You\'ll receive our latest updates and educational content.',
      data: {
        id: `newsletter_${Date.now()}`,
        email: validatedData.email,
        source: validatedData.source || 'website',
        subscribedAt: new Date().toISOString(),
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
    
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    
    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }
    
    // In a real application, you would remove from database/email platform
    console.log('Newsletter unsubscribe:', email);
    
    return NextResponse.json({
      success: true,
      message: 'Successfully unsubscribed from our newsletter.',
    });
  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to unsubscribe. Please try again.' },
      { status: 500 }
    );
  }
}