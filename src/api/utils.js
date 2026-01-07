'use server';

import { cookies } from 'next/headers';


export async function getBaseHeaders(contentType = 'application/json') {
    const headers = {
        'Content-Type': contentType,
    };

    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('mfe_token')?.value;

    if (sessionToken) {
        // En una API real, el token se añade como Authorization: Bearer <token>
        headers['Authorization'] = `Bearer ${sessionToken}`;
    }

    return headers;
}

