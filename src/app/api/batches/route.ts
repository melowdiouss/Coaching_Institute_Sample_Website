import { NextRequest, NextResponse } from 'next/server';

const mockBatches = [
  {
    id: '1',
    courseName: 'JEE Advanced 2025 - Regular Batch',
    faculty: 'Prof. Rajesh Kumar',
    startDate: '2025-01-15',
    endDate: '2025-12-31',
    duration: '12 Months',
    mode: 'Offline',
    timing: '9:00 AM - 1:00 PM',
    seatsAvailable: 45,
    totalSeats: 60,
    fees: 180000,
    status: 'Upcoming',
    category: 'JEE',
  },
  {
    id: '2',
    courseName: 'JEE Advanced 2025 - Weekend Batch',
    faculty: 'Prof. Sunita Rao',
    startDate: '2025-01-20',
    endDate: '2025-12-31',
    duration: '12 Months',
    mode: 'Online',
    timing: '6:00 PM - 9:00 PM (Sat-Sun)',
    seatsAvailable: 30,
    totalSeats: 50,
    fees: 150000,
    status: 'Upcoming',
    category: 'JEE',
  },
  {
    id: '3',
    courseName: 'JEE Main 2025 - Crash Course',
    faculty: 'Prof. Amit Singh',
    startDate: '2025-02-01',
    endDate: '2025-05-31',
    duration: '4 Months',
    mode: 'Hybrid',
    timing: '4:00 PM - 8:00 PM',
    seatsAvailable: 25,
    totalSeats: 40,
    fees: 85000,
    status: 'Upcoming',
    category: 'JEE',
  },
  {
    id: '4',
    courseName: 'NEET 2025 - Regular Batch',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-01-15',
    endDate: '2025-11-30',
    duration: '11 Months',
    mode: 'Offline',
    timing: '9:00 AM - 1:00 PM',
    seatsAvailable: 40,
    totalSeats: 60,
    fees: 160000,
    status: 'Upcoming',
    category: 'NEET',
  },
  {
    id: '5',
    courseName: 'NEET 2025 - Weekend Batch',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-02-01',
    endDate: '2025-11-30',
    duration: '10 Months',
    mode: 'Online',
    timing: '6:00 PM - 9:00 PM (Sat-Sun)',
    seatsAvailable: 30,
    totalSeats: 50,
    fees: 120000,
    status: 'Upcoming',
    category: 'NEET',
  },
  {
    id: '6',
    courseName: 'NEET 2025 - Crash Course',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-03-01',
    endDate: '2025-06-30',
    duration: '4 Months',
    mode: 'Online',
    timing: '10:00 AM - 2:00 PM',
    seatsAvailable: 20,
    totalSeats: 35,
    fees: 75000,
    status: 'Upcoming',
    category: 'NEET',
  },
  {
    id: '7',
    courseName: 'Foundation Class 9 - Evening Batch',
    faculty: 'Prof. Amit Singh',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    duration: '12 Months',
    mode: 'Hybrid',
    timing: '4:00 PM - 7:00 PM',
    seatsAvailable: 25,
    totalSeats: 40,
    fees: 75000,
    status: 'Ongoing',
    category: 'Foundation',
  },
  {
    id: '8',
    courseName: 'Foundation Class 10 - Morning Batch',
    faculty: 'Prof. Amit Singh',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    duration: '12 Months',
    mode: 'Offline',
    timing: '7:00 AM - 10:00 AM',
    seatsAvailable: 15,
    totalSeats: 30,
    fees: 75000000,
    status: 'Ongoing',
    category: 'Foundation',
  },
  {
    id: '9',
    courseName: 'Foundation Class 11 - Bridge Course',
    faculty: 'Prof. Sunita Rao',
    startDate: '2025-06-01',
    endDate: '2026-05-31',
    duration: '12 Months',
    mode: 'Online',
    timing: '5:00 PM - 8:00 PM',
    seatsAvailable: 35,
    totalSeats: 50,
    fees: 95000,
    status: 'Upcoming',
    category: 'Foundation',
  },
  {
    id: '10',
    courseName: 'Olympiad Excellence - Weekend',
    faculty: 'Prof. Rajesh Kumar',
    startDate: '2025-07-01',
    endDate: '2026-06-30',
    duration: '12 Months',
    mode: 'Online',
    timing: '10:00 AM - 1:00 PM (Sat-Sun)',
    seatsAvailable: 20,
    totalSeats: 30,
    fees: 65000,
    status: 'Upcoming',
    category: 'Olympiads',
  },
  {
    id: '11',
    courseName: 'Board + JEE Integrated - Regular',
    faculty: 'Prof. Sunita Rao',
    startDate: '2025-04-01',
    endDate: '2027-03-31',
    duration: '24 Months',
    mode: 'Offline',
    timing: '8:00 AM - 2:00 PM',
    seatsAvailable: 10,
    totalSeats: 25,
    fees: 220000,
    status: 'Ongoing',
    category: 'Integrated',
  },
  {
    id: '12',
    courseName: 'Board + NEET Integrated - Regular',
    faculty: 'Dr. Priya Sharma',
    startDate: '2025-04-01',
    endDate: '2027-03-31',
    duration: '24 Months',
    mode: 'Hybrid',
    timing: '8:00 AM - 2:00 PM',
    seatsAvailable: 12,
    totalSeats: 25,
    fees: 210000,
    status: 'Ongoing',
    category: 'Integrated',
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Pagination
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    
    // Filters
    const search = searchParams.get('search')?.toLowerCase() || '';
    const category = searchParams.get('category') || 'all';
    const mode = searchParams.get('mode') || 'all';
    const status = searchParams.get('status') || 'all';
    
    // Sorting
    const sortBy = searchParams.get('sortBy') || 'startDate';
    const sortOrder = searchParams.get('sortOrder') || 'asc';
    
    let filteredBatches = [...mockBatches];
    
    // Apply search filter
    if (search) {
      filteredBatches = filteredBatches.filter(batch => 
        batch.courseName.toLowerCase().includes(search) ||
        batch.faculty.toLowerCase().includes(search)
      );
    }
    
    // Apply category filter
    if (category && category !== 'All') {
      filteredBatches = filteredBatches.filter(batch => batch.category === category);
    }
    
    // Apply mode filter
    if (mode && mode !== 'All') {
      filteredBatches = filteredBatches.filter(batch => batch.mode === mode);
    }
    
    // Apply status filter
    if (status && status !== 'All') {
      filteredBatches = filteredBatches.filter(batch => batch.status === status);
    }
    
    // Apply sorting
    filteredBatches.sort((a, b) => {
      let aVal = a[sortBy as keyof typeof a];
      let bVal = b[sortBy as keyof typeof b];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
    
    // Pagination
    const total = filteredBatches.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedBatches = filteredBatches.slice(start, end);
    
    return NextResponse.json({
      batches: paginatedBatches,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
      filters: {
        categories: [...new Set(mockBatches.map(b => b.category))],
        modes: [...new Set(mockBatches.map(b => b.mode))],
        statuses: [...new Set(mockBatches.map(b => b.status))],
      },
    });
  } catch (error) {
    console.error('Error fetching batches:', error);
    return NextResponse.json(
      { error: 'Failed to fetch batches' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['courseName', 'faculty', 'startDate', 'endDate', 'duration', 'mode', 'timing', 'seatsAvailable', 'totalSeats', 'fees', 'status', 'category'];
    
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }
    
    // Create new batch
    const newBatch = {
      id: String(mockBatches.length + 1),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    mockBatches.push(newBatch);
    
    return NextResponse.json(newBatch, { status: 201 });
  } catch (error) {
    console.error('Error creating batch:', error);
    return NextResponse.json(
      { error: 'Failed to create batch' },
      { status: 500 }
    );
  }
}