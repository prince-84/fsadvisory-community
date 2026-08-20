import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM properties ORDER BY created_at DESC');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { title, slug, type, category, description, price, bedrooms, bathrooms, area, location, status, roi, images, featured } = data;
    
    const [result] = await pool.query(
      'INSERT INTO properties (title, slug, type, category, description, price, bedrooms, bathrooms, area, location, status, roi, images, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, slug, type, category, description, price, bedrooms, bathrooms, area, location, status, roi, JSON.stringify(images), featured]
    );
    
    return NextResponse.json({ id: (result as any).insertId, message: 'Property created successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create property' }, { status: 500 });
  }
}
