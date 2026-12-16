import { NextResponse } from 'next/server';

const DEFAULT_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRJwXvHyOIGP9jANp0Q0Fc27ON5EjuSSfeu8f4nUbrkuNE7sbYDyJiwONDGv1BBJFI9bJ_UahqKUpM/pub?output=csv';

export async function GET() {
  const url = (
    process.env.COURT_SHEET_CSV_URL ||
    process.env.NEXT_PUBLIC_COURT_SHEET_CSV_URL ||
    DEFAULT_SHEET_CSV_URL
  ).trim();

  try {
    const res = await fetch(url, {
      cache: 'no-store',
      redirect: 'follow',
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Google Sheets returned HTTP ${res.status}`, url },
        { status: 502 }
      );
    }

    const csv = await res.text();
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Server fetch failed',
        url,
      },
      { status: 500 }
    );
  }
}