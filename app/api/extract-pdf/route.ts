import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Try to extract as text
      let text = '';

      // Check if it's a PDF
      if (buffer.toString('utf8', 0, 4) === '%PDF') {
        // For PDFs, extract readable text by filtering binary
        text = buffer
          .toString('latin1')
          .replace(/%PDF[^\n]*/g, '')
          .replace(/stream[\s\S]*?endstream/g, '')
          .replace(/obj[\s\S]*?endobj/g, '')
          .replace(/[^\x20-\x7E\n\r\t]/g, '')
          .replace(/\s+/g, ' ')
          .trim();
      } else {
        // For text files
        text = buffer.toString('utf8');
      }

      // Clean up
      text = text
        .replace(/\0/g, '')
        .replace(/\x00/g, '')
        .trim();

      if (text.length < 20) {
        return NextResponse.json(
          { error: 'File contains less than 20 characters of readable text' },
          { status: 400 }
        );
      }

      return NextResponse.json({ text });
    } catch (readError) {
      console.error('Error reading file:', readError);
      return NextResponse.json(
        { error: 'Could not read file content. Please use a text-based format or paste text directly.' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error processing file:', error);
    return NextResponse.json(
      { error: 'Failed to process file' },
      { status: 500 }
    );
  }
}
