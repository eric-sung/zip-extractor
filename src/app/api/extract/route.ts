import { NextResponse } from 'next/server';
import { ExtractResult } from '@/lib/types';
import JSZip from 'jszip';
import { lookup } from 'mime-types';
import { v4 as uuidv4 } from 'uuid';
import * as Seven from 'node-7z';

// Helper function to get MIME type from filename
function getMimeType(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const mimeType = lookup(ext);
  return mimeType || 'application/octet-stream';
}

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
      // Get file content as base64 for better compatibility
      const isBinary = !['.txt', '.json', '.js', '.ts', '.html', '.css', '.md'].some(ext => relativePath.endsWith(ext));
      let fileContent: string | ArrayBuffer;
      let isBase64 = false;
      
      if (isBinary) {
        // For binary files (like images), use base64
        const arrayBuffer = await zipEntry.async('arraybuffer');
        const buffer = Buffer.from(arrayBuffer);
        fileContent = buffer.toString('base64');
        isBase64 = true;
      } else {
        // For text files, keep as text
        try {
          fileContent = await zipEntry.async('text');
        } catch (e) {
          // Fallback to base64 if text conversion fails
          const arrayBuffer = await zipEntry.async('arraybuffer');
          const buffer = Buffer.from(arrayBuffer);
          fileContent = buffer.toString('base64');
          isBase64 = true;
        }
      }

      // Get the file size
      const fileSize = await zipEntry.async('arraybuffer').then(buf => buf.byteLength);
      
      files.push({
        name: relativePath.split('/').pop() || 'file',
        path: relativePath,
        size: fileSize,
        content: fileContent,
        isBase64,
        mimeType: getMimeType(relativePath),
        lastModified: zipEntry.date || new Date(),
      });
    } catch (error) {
      console.error(`Error processing file ${relativePath}:`, error);
      // Continue with next file even if one fails
    }
  }
  return files;
}

// 7z extraction using node-7z

// RAR extraction using unrar.js
async function extract7z(buffer: Buffer): Promise<any[]> {
  const files: any[] = [];
  const tmp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const fs = await import('fs');
  
  // Create a temporary directory for extraction
  const tempDir = path.join(os.tmpdir(), `extract-7z-${uuidv4()}`);
  await tmp.mkdir(tempDir, { recursive: true });
  
  try {
    // Save buffer to a temporary file
    const tempFile = path.join(tempDir, 'archive.7z');
    await tmp.writeFile(tempFile, buffer);
    
    // Extract using node-7z
    const extractStream = Seven.extractFull(tempFile, tempDir);
    
    // Wait for extraction to complete
    await new Promise((resolve, reject) => {
      extractStream.on('end', resolve);
      extractStream.on('error', reject);
    });
    
    // Read all extracted files
    const readFiles = await tmp.readdir(tempDir, { recursive: true });
    
    for (const file of readFiles) {
      const filePath = path.join(tempDir, file);
      const stats = await tmp.stat(filePath);
      
      if (stats.isFile()) {
        const fileData = await tmp.readFile(filePath);
        
        files.push({
          name: file,
          data: fileData,
          size: fileData.length,
          mimeType: getMimeType(file) || 'application/octet-stream',
          isText: isTextFile(file)
        });
      }
    }
    
    return files;
  } catch (error) {
    console.error('7z extraction error:', error);
    throw new Error(`Failed to extract 7z archive: ${error instanceof Error ? error.message : 'Unknown error'}`);
  } finally {
    // Clean up temporary directory
    try {
      await tmp.rm(tempDir, { recursive: true, force: true });
    } catch (cleanupError) {
      console.error('Error cleaning up temporary directory:', cleanupError);
    }
  }
}

async function extractRar(buffer: Buffer): Promise<any[]> {
  console.log('Starting RAR extraction...');
  const unrar = await import('@mh-cbon/decompress-unrar');
  const tmp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { v4: uuidv4 } = await import('uuid');
  const fs = await import('fs');

  // Create a temporary directory for extraction
  const tempDir = path.join(os.tmpdir(), `extract-rar-${uuidv4()}`);
  console.log(`Created temporary directory: ${tempDir}`);
  
  try {
    await tmp.mkdir(tempDir, { recursive: true });
    console.log('Temporary directory created successfully');

    // Save buffer to a temporary file
    const tempFile = path.join(tempDir, 'archive.rar');
    console.log(`Saving buffer to temporary file: ${tempFile}`);
    await tmp.writeFile(tempFile, buffer);
    console.log('Temporary file saved successfully');

    try {
      console.log('Extracting RAR contents...');
      
      // Extract RAR using decompress-unrar
      await unrar.default(tempFile, tempDir);
      
      console.log('RAR extraction completed, reading extracted files...');
      
      // Read all extracted files
      const files: any[] = [];
      
      // Recursively read all files in the extraction directory
      const readFilesRecursively = async (dir: string, baseDir: string = '') => {
        const entries = await tmp.readdir(dir, { withFileTypes: true });
        
        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);
          const relativePath = path.join(baseDir, entry.name);
          
          if (entry.isDirectory()) {
            await readFilesRecursively(fullPath, relativePath);
          } else {
            try {
              const fileData = await tmp.readFile(fullPath);
              const fileName = path.basename(relativePath);
              const isText = isTextFile(fileName);
              const stats = await tmp.stat(fullPath);
              
              files.push({
                name: fileName,
                path: relativePath.replace(/\\/g, '/'),
                size: stats.size,
                content: isText ? fileData.toString('utf-8') : fileData.toString('base64'),
                isBase64: !isText,
                mimeType: getMimeType(fileName),
                lastModified: stats.mtime
              });
            } catch (error) {
              console.error(`Error processing file ${relativePath}:`, error);
            }
          }
        }
      };
      
      await readFilesRecursively(tempDir);
      
      console.log(`Successfully extracted ${files.length} files from RAR archive`);
      return files;
    } catch (error) {
      console.error('Error during RAR extraction:', error);
      throw new Error(`Failed to extract RAR: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  } finally {
    // Clean up temporary files
    try {
      console.log('Cleaning up temporary files...');
      await tmp.rm(tempDir, { recursive: true, force: true });
      console.log('Temporary files cleaned up');
    } catch (error) {
      console.error('Error cleaning up temporary files:', error);
    }
  }

// 7z extraction using node-7z
async function extract7z(buffer: Buffer): Promise<any[]> {
  console.log('Starting 7z extraction...');
  const { extractFull } = await import('node-7z');
  const tmp = await import('node:fs/promises');
  const os = await import('node:os');
  const path = await import('node:path');
  const { v4: uuidv4 } = await import('uuid');

  // Create a temporary directory for extraction
  const tempDir = path.join(os.tmpdir(), `extract-${uuidv4()}`);
  console.log(`Created temporary directory: ${tempDir}`);
  
  try {
    await tmp.mkdir(tempDir, { recursive: true });
    console.log('Temporary directory created successfully');

    // Save buffer to a temporary file
    const tempFile = path.join(tempDir, 'archive.7z');
    console.log(`Saving buffer to temporary file: ${tempFile}`);
    await tmp.writeFile(tempFile, buffer);
    console.log('Temporary file saved successfully');

    try {
      console.log('Starting 7z extraction process...');
      const extraction = extractFull(tempFile, tempDir);
      
      // Add event listeners for progress and errors
      extraction.on('progress', (progress) => {
        console.log('Extraction progress:', progress);
      });
      
      extraction.on('error', (err) => {
        console.error('Extraction error:', err);
      });
      
      // Wait for extraction to complete
      await extraction;
      console.log('7z extraction completed successfully');
      
      // Read all extracted files
      const files: any[] = [];
      await processDirectory(tempDir, tempDir, files);
      
      console.log(`Found ${files.length} files after extraction`);
      return files;
    } catch (error) {
      console.error('Error during 7z extraction:', error);
      // List directory contents for debugging
      try {
        const entries = await tmp.readdir(tempDir);
        console.log('Directory contents after extraction error:', entries);
      } catch (readError) {
        console.error('Could not read temp directory:', readError);
      }
      throw error;
    }
  } catch (error) {
    console.error('Error in 7z extraction process:', error);
    throw error;
  } finally {
    // Clean up temporary files
    try {
      console.log('Cleaning up temporary files...');
      await tmp.rm(tempDir, { recursive: true, force: true });
      console.log('Temporary files cleaned up');
    } catch (error) {
      console.error('Error cleaning up temporary files:', error);
    }
  }
}

async function processDirectory(basePath: string, currentPath: string, files: any[]): Promise<void> {
  console.log(`Processing directory: ${currentPath} (base: ${basePath})`);
  const fs = await import('node:fs/promises');
  const path = await import('node:path');
  
  let entries;
  try {
    entries = await fs.readdir(currentPath, { withFileTypes: true });
    console.log(`Found ${entries.length} entries in ${currentPath}`);
  } catch (error) {
    console.error(`Error reading directory ${currentPath}:`, error);
    return;
  }
  
  for (const entry of entries) {
    const fullPath = path.join(currentPath, entry.name);
    const relativePath = path.relative(basePath, fullPath);
    
    if (entry.isDirectory()) {
      await processDirectory(basePath, fullPath, files);
    } else {
      try {
        const stats = await fs.stat(fullPath);
        const content = await fs.readFile(fullPath);
        const isText = isTextFile(entry.name);
        
        files.push({
          name: entry.name,
          path: relativePath.replace(/\\/g, '/'), // Convert Windows paths to forward slashes
          size: stats.size,
          content: isText ? content.toString('utf8') : content.toString('base64'),
          isBase64: !isText,
          mimeType: getMimeType(entry.name),
          lastModified: stats.mtime
        });
      } catch (error) {
        console.error(`Error reading file ${fullPath}:`, error);
      }
    }
  }
}

}

function isTextFile(filename: string): boolean {
  const textExtensions = ['.txt', '.json', '.js', '.ts', '.html', '.css', '.md', '.xml', '.csv', '.yaml', '.yml', '.ini', '.conf'];
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return textExtensions.includes(`.${ext}`);
}

// Add an empty export to ensure this is a module
