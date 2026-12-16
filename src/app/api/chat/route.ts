import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

const DEFAULT_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRJwXvHyOlGP9jANp0Q0Fc27ON5EjuSSfeu8f4nUbrkuNE7sbYDyJiw0NDGv1BBJFI9bJ_UahqKUhpM/pub?output=csv';

export async function GET() {
  const url = (
    process.env.COURT_SHEET_CSV_URL ||
    process.env.NEXT_PUBLIC_COURT_SHEET_CSV_URL ||
    DEFAULT_SHEET_CSV_URL
  ).trim();

  try {
    const res = await fetch(url, {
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