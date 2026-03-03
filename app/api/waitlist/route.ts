import { NextRequest, NextResponse } from 'next/server';

// This is a mock API endpoint. In production, you would:
// 1. Validate the email format
// 2. Store the data in a database
// 3. Send a confirmation email
// 4. Implement rate limiting
// 5. Add error handling and logging

interface WaitlistEntry {
  email: string;
  isClinicPartner: boolean;
  timestamp: string;
}

// In production, this would be a database call
const waitlistEntries: WaitlistEntry[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, isClinicPartner } = body;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Valid email is required' },
        { status: 400 }
      );
    }

    // Check for duplicates
    if (waitlistEntries.some(entry => entry.email === email)) {
      return NextResponse.json(
        { error: 'This email is already on the waitlist' },
        { status: 400 }
      );
    }

    // Create entry
    const entry: WaitlistEntry = {
      email,
      isClinicPartner: isClinicPartner || false,
      timestamp: new Date().toISOString(),
    };

    // Store entry (in production, this would be database.insert())
    waitlistEntries.push(entry);

    console.log('[v0] Waitlist signup:', entry);

    // In production, you would:
    // - Send confirmation email
    // - Add to email marketing platform
    // - Log analytics event

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully joined the waitlist',
        email: email,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[v0] Waitlist API error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // This endpoint is for testing only
  return NextResponse.json({
    totalSignups: waitlistEntries.length,
    clinicPartners: waitlistEntries.filter(e => e.isClinicPartner).length,
  });
}
