import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.redirect(
    "https://drive.google.com/file/d/1_WF6HRbg04PgB2yRNzwFZB4kZc5pnLsW/view"
  );
}
