import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST() {
  try {
    // Insert a sample category if none exists
    const { data: existing } = await supabase.from('categories').select('id').limit(1);
    if (existing && existing.length > 0) {
      return NextResponse.json({ ok: true, message: 'Seed skipped (data exists)' });
    }

    const now = new Date().toISOString();

    const { error: cErr } = await supabase.from('categories').insert([
      {
        name: 'Sarees',
        slug: 'sarees',
        display_order: 1,
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    // Create a sample product
    const { error: pErr } = await supabase.from('products').insert([
      {
        sku: 'DH-0001',
        name: 'Elegant Silk Saree',
        slug: 'elegant-silk-saree',
        description: 'Luxurious silk saree with gold zari work.',
        category_id: null,
        price: 4999.0,
        stock_quantity: 10,
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ]);

    // Add a banner
    const { error: bErr } = await supabase.from('banners').insert([
      {
        title: 'Welcome to Dharvi Closets',
        image_url: '/icons/icon.svg',
        position: 'hero',
        is_active: true,
        created_at: now,
      },
    ]);

    if (cErr || pErr || bErr) {
      return NextResponse.json({ ok: false, errors: { cErr, pErr, bErr } }, { status: 500 });
    }

    return NextResponse.json({ ok: true, message: 'Seed completed' });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
