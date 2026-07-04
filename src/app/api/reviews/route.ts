import { NextRequest, NextResponse } from 'next/server';

const mockReviews = [
  {
    id: '1',
    name: 'Aarav Sharma',
    exam: 'JEE Advanced 2024 - AIR 3',
    course: 'JEE Advanced Program',
    batch: 'Regular 2022-24',
    rating: 5,
    date: '2024-06-15',
    content: 'Best decision of my life. The faculty is exceptional, especially Prof. Rajesh Kumar for Physics. The test series is exactly like the real exam. Doubt support is available 24/7. Highly recommended!',
    verified: true,
    helpful: 234,
  },
  {
    id: '2',
    name: 'Priya Patel',
    exam: 'NEET 2024 - AIR 7',
    course: 'NEET Medical Program',
    batch: 'Regular 2022-24',
    rating: 5,
    date: '2024-06-10',
    content: 'Coming from a small town, online classes were a blessing. Dr. Priya Sharma\'s biology is amazing. The DPPs kept me consistent. Test series was exactly like NEET. Got AIR 7!',
    verified: true,
    helpful: 189,
  },
  {
    id: '3',
    name: 'Rohan Gupta',
    exam: 'JEE Advanced 2024 - AIR 12',
    course: 'JEE Advanced Program',
    batch: 'Weekend 2022-24',
    rating: 5,
    date: '2024-06-08',
    content: 'Weekend batch was perfect for me. Prof. Sunita Rao\'s math teaching is unique. Recorded lectures helped with revision. Rank predictor was accurate. Great experience overall.',
    verified: true,
    helpful: 156,
  },
  {
    id: '4',
    name: 'Ananya Singh',
    exam: 'NEET 2024 - AIR 15',
    course: 'NEET Medical Program',
    batch: 'Online 2022-24',
    rating: 5,
    date: '2024-06-05',
    content: 'Was skeptical about online coaching but proved wrong. Live classes are interactive. Doubt team is super responsive. Study material is concise. Parent meetings kept my parents informed.',
    verified: true,
    helpful: 134,
  },
  {
    id: '5',
    name: 'Arjun Mehta',
    exam: 'JEE Advanced 2024 - AIR 23',
    course: 'JEE Advanced Program',
    batch: 'Regular 2022-24',
    rating: 5,
    date: '2024-06-01',
    content: 'Peer learning environment is unmatched. Faculty open-door policy. Library open late. Monthly parent updates. Made lifelong friends. Prof. Amit Singh\'s organic chemistry is legendary.',
    verified: true,
    helpful: 112,
  },
  {
    id: '6',
    name: 'Sneha Reddy',
    exam: 'NEET 2024 - AIR 31',
    course: 'NEET Medical Program',
    batch: 'Hybrid 2022-24',
    rating: 5,
    date: '2024-05-28',
    content: 'Hybrid model is best of both worlds. Biology practicals excellent. Test analysis detailed. Scholarship (Early Bird + Merit) helped financially. Biology practicals were excellent.',
    verified: true,
    helpful: 98,
  },
  {
    id: '7',
    name: 'Vikram Joshi',
    exam: 'JEE Advanced 2024 - AIR 45',
    course: 'JEE Advanced Program',
    batch: 'Regular 2022-24',
    rating: 4,
    date: '2024-05-25',
    content: 'Prof. Amit Singh\'s organic chemistry is storytelling. DPPs built speed. Error analysis eye-opening. Motivational sessions helped during tough times. Only wish: more weekend doubt sessions.',
    verified: true,
    helpful: 87,
  },
  {
    id: '8',
    name: 'Kavya Nair',
    exam: 'NEET 2024 - AIR 52',
    course: 'NEET Medical Program',
    batch: 'Weekend 2022-24',
    rating: 5,
    date: '2024-05-20',
    content: 'Balancing boards and NEET was impossible until EduPrime. Integrated program covered both. Faculty provided emotional support. Meditation sessions helped anxiety. Alumni network strong.',
    verified: true,
    helpful: 76,
  },
  {
    id: '9',
    name: 'Rahul Verma',
    exam: 'JEE Main 2024 - 99.97 %ile',
    course: 'JEE Main Program',
    batch: 'Crash Course 2024',
    rating: 4,
    date: '2024-05-15',
    content: 'Crash course was intense but worth it. Covered all high-yield topics. Mock tests were exactly like JEE Main. Got 99.97 percentile. Only 6 months prep. Great for last-minute prep.',
    verified: true,
    helpful: 65,
  },
  {
    id: '10',
    name: 'Meera Krishnan',
    exam: 'NEET 2024 - 680/720',
    course: 'NEET Crash Course',
    batch: 'Crash Course 2024',
    rating: 5,
    date: '2024-05-10',
    content: 'Best crash course ever. Covered all NCERT thoroughly. Daily tests kept me on track. Biology diagrams and mnemonics were lifesavers. Got 680/720 in just 4 months!',
    verified: true,
    helpful: 54,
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
    const rating = searchParams.get('rating') || 'all';
    const course = searchParams.get('course') || 'all';
    
    // Sorting
    const sortBy = searchParams.get('sortBy') || 'recent';
    
    let filteredReviews = [...mockReviews];
    
    // Apply search filter
    if (search) {
      filteredReviews = filteredReviews.filter(review => 
        review.name.toLowerCase().includes(search) ||
        review.exam.toLowerCase().includes(search) ||
        review.content.toLowerCase().includes(search)
      );
    }
    
    // Apply rating filter
    if (rating && rating !== 'all') {
      filteredReviews = filteredReviews.filter(review => review.rating === parseInt(rating));
    }
    
    // Apply course filter
    if (course && course !== 'all') {
      filteredReviews = filteredReviews.filter(review => review.course === course);
    }
    
    // Apply sorting
    filteredReviews.sort((a, b) => {
      if (sortBy === 'recent') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (sortBy === 'highest') {
        return b.rating - a.rating;
      } else if (sortBy === 'lowest') {
        return a.rating - b.rating;
      } else if (sortBy === 'helpful') {
        return b.helpful - a.helpful;
      }
      return 0;
    });
    
    // Pagination
    const total = filteredReviews.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginatedReviews = filteredReviews.slice(start, end);
    
    // Calculate rating distribution
    const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
      const count = mockReviews.filter(r => r.rating === stars).length;
      return {
        stars,
        count,
        percentage: Math.round((count / mockReviews.length) * 100),
      };
    });
    
    const averageRating = mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length;
    const totalReviews = mockReviews.length;
    
    return NextResponse.json({
      reviews: paginatedReviews,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
      summary: {
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews,
        ratingDistribution,
      },
      filters: {
        courses: [...new Set(mockReviews.map(r => r.course))],
      },
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['name', 'exam', 'course', 'batch', 'rating', 'content'];
    
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }
    
    // Validate rating
    if (body.rating < 1 || body.rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }
    
    // Create new review
    const newReview = {
      id: String(mockReviews.length + 1),
      ...body,
      date: new Date().toISOString().split('T')[0],
      verified: false,
      helpful: 0,
    };
    
    mockReviews.unshift(newReview);
    
    return NextResponse.json(newReview, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    );
  }
}