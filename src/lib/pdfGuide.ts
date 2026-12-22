import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a formatted PDF document from an unlocked guide/prompt.
 * Only called after verified Razorpay payment.
 */
export function downloadGuideAsPdf(params: {
  id: string;
  title: string;
  category: string;
  content: string;
}): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const maxWidth = pageWidth - margin * 2;

  // Header band matching Bepro.ai cobalt blue
  doc.setFillColor(33, 50, 217);
  doc.rect(0, 0, pageWidth, 34, 'F');

  doc.setTextColor(212, 250, 51);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(`BEPRO.AI  |  ${params.category}`, margin, 13);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.text(params.title.toUpperCase(), margin, 24, { maxWidth });

  // Body content
  doc.setTextColor(17, 17, 17);
  doc.setFont('courier', 'normal');
  doc.setFontSize(9.5);

  const lines = doc.splitTextToSize(params.content, maxWidth);
  let y = 46;
  const lineHeight = 5.2;

  for (const line of lines) {
    if (y > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, margin, y);
    y += lineHeight;
  }

  // Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(90, 96, 114);
  doc.text(
    'Licensed for personal & commercial use — https://beproai.vercel.app',
    margin,
    pageHeight - 10
  );

  doc.save(`${params.id}.pdf`);
}
