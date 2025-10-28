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
  'application/octet-stream',
];

export async function POST(request: Request) {
  console.log('Extract request received');
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    console.log(`Received ${files.length} files`);

    // Validate files
    if (!files || files.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No files provided' },
        { status: 400 }
      );
    }

    // Check file size and type
    for (const file of files) {
      console.log(`Processing file: ${file.name}, type: ${file.type}, size: ${file.size} bytes`);
      
      if (file.size > MAX_FILE_SIZE) {
        const error = `File ${file.name} is too large (max 100MB)`;
        console.error(error);
        return NextResponse.json(
          { success: false, error },
          { status: 400 }
        );
      }

      const fileExt = file.name.split('.').pop()?.toLowerCase();
      if (!ALLOWED_TYPES.includes(file.type) && !fileExt?.match(/^(zip|rar|7z)$/)) {
        const error = `Unsupported file type: ${file.name} (type: ${file.type})`;
        console.error(error);
        return NextResponse.json(
          { success: false, error },
          { status: 400 }
        );
      }
    }

    // Process each file
    const results: ExtractResult[] = [];
    
    for (const file of files) {
      try {
        console.log(`Starting extraction of ${file.name}`);
        const fileBuffer = Buffer.from(await file.arrayBuffer());
        console.log(`File buffer size: ${fileBuffer.length} bytes`);
        
        const extractedFiles = await extractArchive(fileBuffer, file.name);
        console.log(`Successfully extracted ${extractedFiles.length} files from ${file.name}`);
        
        results.push({
          success: true,
          files: extractedFiles,
          originalName: file.name,
        });
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        console.error(`Error extracting ${file.name}:`, errorMsg, error);
        
        results.push({
          success: false,
          originalName: file.name,
          error: errorMsg,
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
  for (const [relativePath, zipEntry] of Object.entries(content.files)) {
    if (zipEntry.dir) continue; // Skip directories
    
    try {
      // Get file content as text first, fallback to array buffer for binary files
      let fileContent: string | ArrayBuffer;
      try {
        fileContent = await zipEntry.async('text');
      } catch (e) {
        fileContent = await zipEntry.async('arraybuffer');
      }

      // Get the file size
      const fileSize = fileContent instanceof ArrayBuffer ? fileContent.byteLength : Buffer.byteLength(fileContent);
      
      files.push({
        name: relativePath.split('/').pop() || 'file',
        path: relativePath,
        size: fileSize,
        content: fileContent,
        lastModified: zipEntry.date || new Date(),
      });
    } catch (error) {
      console.error(`Error processing file ${relativePath}:`, error);
      // Continue with next file even if one fails
    }
  }
  return files;
}

// RAR extraction is not supported in this demo
async function extractRar(buffer: Buffer): Promise<any[]> {
  throw new Error('RAR extraction is not supported. Please use ZIP format.');
}

// 7z extraction is not supported in this demo
async function extract7z(buffer: Buffer): Promise<any[]> {
  throw new Error('7z extraction is not supported. Please use ZIP format.');
}
