import { NextResponse } from "next/server";
import { getVideos } from "@/lib/queries";
export const dynamic = "force-dynamic";
export async function GET() { return NextResponse.json({ videos: await getVideos() }); }
