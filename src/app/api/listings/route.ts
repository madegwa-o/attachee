import { MongoClient } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

const MONGODB_URI = process.env.MONGODB_URI!;
const DATABASE_NAME = process.env.GENERAL_DATABASE_NAME!;

async function getDatabase() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  return client.db(DATABASE_NAME);
}

export async function GET() {
  try {
    const db = await getDatabase();
    const listings = await db
      .collection('listings')
      .find({})
      .sort({ _id: -1 })
      .toArray();

    return NextResponse.json(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch listings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { companyName, deadline, intakes, link } = body;

    if (!companyName || !deadline || !intakes || !link) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const result = await db.collection('listings').insertOne({
      companyName,
      deadline,
      intakes,
      link,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { id: result.insertedId, ...body },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating listing:', error);
    return NextResponse.json(
      { error: 'Failed to create listing' },
      { status: 500 }
    );
  }
}
