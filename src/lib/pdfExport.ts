// src/lib/pdfExport.ts
//
// Wraps html2pdf.js targeting the exact DOM node rendered by
// DocumentPreview (#document-preview-page), so what you see in the
// preview pane is exactly what gets exported.

import html2pdf from 'html2pdf.js';

export const exportDocumentToPdf = (
  elementId: string,
  documentNumber: string
) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element #${elementId} not found for PDF export`);
    return;
  }

  const options = {
    margin: 0,
    filename: `${documentNumber || 'document'}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
  };

  html2pdf().set(options).from(element).save();
};
