import { NextResponse } from 'next/server';
import { ExtractResult } from '@/lib/types';
import JSZip from 'jszip';

// Maximum file size (100MB)
const MAX_FILE_SIZE = 100 * 1024 * 1024;

// Allowed file types
const ALLOWED_TYPES = [
  'application/zip',
  'application/x-zip-compressed',
  'application/x-rar-compressed',
  'application/x-7z-compressed',
  'application/octet-stream', // For some RAR files
];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];

    // Validate files
    if (!files || files.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No files provided' },
        { status: 400 }
      );
    }

    // Check file size and type
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { success: false, error: `File ${file.name} is too large (max 100MB)` },
          { status: 400 }
        );
      }

      if (!ALLOWED_TYPES.includes(file.type) && !file.name.match(/\.(zip|rar|7z)$/i)) {
        return NextResponse.json(
          { success: false, error: `Unsupported file type: ${file.name}` },
          { status: 400 }
        );
      }
    }

    // Process each file
    const results: ExtractResult[] = [];
    
    for (const file of files) {
      try {
        const fileBuffer = Buffer.from(await file.arrayBuffer());
        const extractedFiles = await extractArchive(fileBuffer, file.name);
        results.push({
          success: true,
          files: extractedFiles,
          originalName: file.name,
        });
      } catch (error) {
        results.push({
          success: false,
          originalName: file.name,
          error: error instanceof Error ? error.message : 'Failed to extract file',
        });
      }
    }

    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error('Extraction error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

async function extractArchive(buffer: Buffer, filename: string): Promise<any[]> {
  const extension = filename.split('.').pop()?.toLowerCase();
  
  try {
    if (extension === 'zip') {
      return await extractZip(buffer);
    } else if (extension === 'rar') {
      return await extractRar(buffer);
    } else if (extension === '7z') {
      return await extract7z(buffer);
    } else {
      throw new Error('Unsupported archive format');
    }
  } catch (error) {
    console.error(`Failed to extract ${filename}:`, error);
    throw new Error(`Failed to extract ${filename}: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

async function extractZip(buffer: Buffer): Promise<any[]> {
  const zip = new JSZip();
  const content = await zip.loadAsync(buffer);
  
  const files: any[] = [];
  
  // Process each file in the zip
  for (const [relativePath, file] of Object.entries(content.files)) {
    if (file.dir) continue; // Skip directories
    
    const fileContent = await file.async('arraybuffer');
    
    // Get file size from the array buffer
    const fileSize = fileContent.byteLength;
    
    files.push({
      name: file.name.split('/').pop() || 'unnamed',
      path: relativePath,
      size: fileSize,
      isDirectory: false,
      content: fileContent,
    });
  }
  
  return files;
}

// Placeholder for RAR extraction
async function extractRar(buffer: Buffer): Promise<any[]> {
  // In a real app, you would use a RAR extraction library
  // This is a simplified example
  return [{
    name: 'example.txt',
    path: 'example.txt',
    size: 0,
    isDirectory: false,
    content: 'This is a placeholder for RAR extraction. In a real app, this would contain the actual file content.'
  }];
}

// Placeholder for 7z extraction
async function extract7z(buffer: Buffer): Promise<any[]> {
  // In a real app, you would use a 7z extraction library
  // This is a simplified example
  return [{
    name: 'example.txt',
    path: 'example.txt',
    size: 0,
    isDirectory: false,
    content: 'This is a placeholder for 7z extraction. In a real app, this would contain the actual file content.'
  }];
}
