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
      let text = '';

      // Try to extract text based on file type
      const fileName = file.name.toLowerCase();
      const isPDF = fileName.endsWith('.pdf');
      const isDocx = fileName.endsWith('.docx') || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

      if (isDocx) {
        // For DOCX files, they are ZIP archives, try to extract XML content
        try {
          // Simple DOCX extraction - look for text in XML
          const content = buffer.toString('utf8');
          const textMatches = content.match(/<w:t[^>]*>([^<]+)<\/w:t>/g) || [];
          text = textMatches
            .map(match => match.replace(/<[^>]+>/g, ''))
            .join(' ')
            .trim();
        } catch (e) {
          text = '';
        }
      } else if (isPDF) {
        // For PDFs, attempt simple text extraction by looking for text streams
        try {
          // Convert to latin1 to preserve bytes
          const pdfContent = buffer.toString('latin1');

          // Extract text from PDF streams (simplified approach)
          const matches = pdfContent.match(/BT([\s\S]*?)ET/g) || [];
          for (const match of matches) {
            // Extract strings from Tj and TJ operators
            const strings = match.match(/\((.*?)\)/g) || [];
            for (const str of strings) {
              text += str.replace(/[()]/g, '') + ' ';
            }
          }

          // Clean up
          text = text
            .replace(/\\x[0-9a-f]{2}/gi, '')
            .replace(/[^\x20-\x7E\n]/g, '')
            .trim();
        } catch (e) {
          text = '';
        }
      } else {
        // For plain text files, use UTF-8
        text = buffer.toString('utf8');
      }

      // Clean up text
      text = text
        .replace(/\0/g, '')
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0 && !line.match(/^%|^stream|^endstream|^obj|^endobj|^xref|^trailer/))
        .join('\n')
        .slice(0, 10000) // Limit to 10k characters
        .trim();

      if (!text || text.length < 20) {
        return NextResponse.json(
          {
            error: 'Unable to extract text from file. ' +
                   'For best results, please paste your resume as plain text or use a .txt file.'
          },
          { status: 400 }
        );
      }

      return NextResponse.json({ text });
    } catch (readError) {
      console.error('Error reading file:', readError);
      return NextResponse.json(
        { error: 'Could not extract text from file. Please paste your resume as plain text instead.' },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('Error processing file:', error);
    return NextResponse.json(
      { error: 'Failed to process file. Please paste your resume as text instead.' },
      { status: 500 }
    );
  }
}
