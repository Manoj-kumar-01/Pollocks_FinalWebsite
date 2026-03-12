import { NextResponse } from 'next/server';
import { getContent, saveContent, ContentData } from '@/lib/data';
import { cookies } from 'next/headers';

async function isAdmin() {
    const cookieStore = await cookies();
    return cookieStore.get('admin_session')?.value === 'true';
}

export async function GET() {
    return NextResponse.json(getContent());
}

export async function POST(request: Request) {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const newData: ContentData = await request.json();
    saveContent(newData);
    return NextResponse.json({ success: true });
}
