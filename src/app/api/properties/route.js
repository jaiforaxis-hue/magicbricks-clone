import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Property from '@/models/Property';
import { getServerSession } from 'next-auth/next';
import { buildPropertyQuery, parsePriceValue } from '@/lib/propertyHelpers.mjs';

const MOCK_PROPERTIES = [
  { id: '1', title: 'Luxury 3 BHK Apartment', price: '₹ 1.5 Cr', location: 'Indiranagar', city: 'Bangalore', beds: 3, baths: 3, area: '1800 sqft', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', isNewProperty: true, agent: 'Magic Homes' },
  { id: '2', title: 'Spacious 2 BHK Villa', price: '₹ 95 Lacs', location: 'Whitefield', city: 'Bangalore', beds: 2, baths: 2, area: '1200 sqft', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80', isNewProperty: false, agent: 'Property Experts' },
];

export async function GET(request) {
  try {
    const conn = await connectToDatabase();
    
    // If no DB connection (e.g., MONGODB_URI not set), return mock data
    if (!conn) {
      console.log('No DB connection, returning mock data');
      return NextResponse.json({ success: true, data: MOCK_PROPERTIES });
    }

    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    const type = searchParams.get('type');
    const userId = searchParams.get('user');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const beds = searchParams.get('beds');

    const query = buildPropertyQuery({ city, type, userId, minPrice, maxPrice, beds });
    const properties = await Property.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: properties });
  } catch (error) {
    console.error('Error fetching properties:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ success: false, error: 'Database not connected. Cannot post property.' }, { status: 503 });
    }

    const body = await request.json();
    const priceValue = body.priceValue || parsePriceValue(body.price);
    body.isNewProperty = Boolean(body.isNewProperty);

    if (!priceValue && priceValue !== 0) {
      return NextResponse.json({ success: false, error: 'Invalid or missing price value' }, { status: 400 });
    }

    body.priceValue = priceValue;
    body.user = session.user.id; // Attach the logged-in user's ID
    body.agent = body.agent || session.user.name; // Use the user's name as the agent

    const property = await Property.create(body);

    return NextResponse.json({ success: true, data: property }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
