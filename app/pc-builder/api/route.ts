import { NextResponse } from 'next/server';
import { listBuilderSteps } from '@/pc-builder/backend/list-parts';

export const dynamic = 'force-static';

export function GET() {
	return NextResponse.json({ success: true, data: listBuilderSteps() });
}
