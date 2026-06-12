/**
 * lib/resume/extract.ts
 * Extract plain text from PDF + DOCX.
 */

import mammoth from "mammoth";
import PDFParser from "pdf2json";

type PdfRun = {
  T: string;
};

type PdfTextItem = {
  R?: PdfRun[];
};

type PdfPage = {
  Texts?: PdfTextItem[];
};

type PdfData = {
  Pages?: PdfPage[];
};

function extractPdfText(
  buffer: Buffer
): Promise<string> {
  return new Promise(
    (resolve, reject) => {
      const pdfParser =
        new PDFParser();

      pdfParser.on(
        "pdfParser_dataError",
        (
          err:
            | Error
            | {
                parserError: Error;
              }
        ) => {
          if (
            typeof err ===
              "object" &&
            err !== null &&
            "parserError" in
              err
          ) {
            reject(
              err.parserError
            );
          } else {
            reject(err);
          }
        }
      );

      pdfParser.on(
        "pdfParser_dataReady",
        (
          pdfData: PdfData
        ) => {
          try {
            let text = "";

            for (
              const page of
              pdfData.Pages ??
              []
            ) {
              for (
                const textItem of
                page.Texts ?? []
              ) {
                for (
                  const run of
                  textItem.R ??
                  []
                ) {
                  text +=
                    decodeURIComponent(
                      run.T
                    ) + " ";
                }
              }

              text += "\n";
            }

            resolve(
              text.trim()
            );
          } catch (error) {
            reject(error);
          }
        }
      );

      pdfParser.parseBuffer(
        buffer
      );
    }
  );
}

/**
 * Extract resume text
 */
export async function extractResumeText(
  file: File
): Promise<string> {
  const bytes =
    await file.arrayBuffer();

  const buffer =
    Buffer.from(
      bytes
    );

  // PDF
  if (
    file.type ===
    "application/pdf"
  ) {
    return extractPdfText(
      buffer
    );
  }

  // DOCX
  if (
    file.type ===
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    const result =
      await mammoth.extractRawText(
        { buffer }
      );

    return result.value.trim();
  }

  throw new Error(
    "Unsupported file type."
  );
}