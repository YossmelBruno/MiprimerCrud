import { NextResponse } from 'next/server';

const url =process.env.API_URL;

export async function GET(request: Request) {
  try {
    if (!url) {
      return NextResponse.json(
        { error: 'API URL is not defined' },
        { status: 500 }
      )
      const res = await fetch(url, { cache: 'no-store' });

      if (!res.ok) {
        throw new Error('Failed to fetch data: ${res.statusText}');
      }
      const phones - await res.json();
      console.log(phones);
      return NextResponse.json(phones), { status: 200 };
      }
      } catch (error) {
        console.error('Error fetching data:', error);
        return NextResponse.json(
          { error: 'Internal Server Error'}, 
          { status: 500 }
        );
    }
  }

export async function POST(request: Request) {
  try {
    if (!url) {
      return NextResponse.json(
        { error: 'API URL is not defined' },
        { status: 500 }
      )
    }
    const { body } = await request.json();
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      throw new Error('Failed to post data: ${res.statusText}');
    }
    const newPhone = await res.json();
    return NextResponse.json(newPhone, { status: 201 });
  }
  catch (error) {
    console.error('Error posting data:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}