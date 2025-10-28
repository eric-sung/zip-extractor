import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url');
  
  if (!url) {
    return new NextResponse('URL is required', { status: 400 });
  }

  try {
    // Validate URL format
    let fileUrl: URL;
    try {
      fileUrl = new URL(url);
      // Only allow HTTP/HTTPS for security
      if (!['http:', 'https:'].includes(fileUrl.protocol)) {
        throw new Error('Invalid protocol');
      }
    } catch (err) {
      return new NextResponse('Invalid URL', { status: 400 });
    }

    // Download the file
    const response = await fetch(fileUrl.toString(), {
      headers: {
        // Add any required headers here
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      },
      // Follow redirects
      redirect: 'follow'
    });

    if (!response.ok) {
      return new NextResponse('Failed to download file', { 
        status: response.status 
      });
    }

    // Get the content type and filename
    const contentType = response.headers.get('content-type') || 'application/octet-stream';
    const contentDisposition = response.headers.get('content-disposition') || '';
    
    // Create a new response with the file
    const fileBuffer = await response.arrayBuffer();
    const responseHeaders = new Headers();
    
    // Set content type and disposition
    responseHeaders.set('Content-Type', contentType);
    responseHeaders.set('Content-Disposition', contentDisposition || 'attachment');
    
    // Add CORS headers if needed
    responseHeaders.set('Access-Control-Allow-Origin', '*');
    
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: responseHeaders,
    });
    
  } catch (error) {
    console.error('Error downloading file:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

// Add CORS headers for preflight requests
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
