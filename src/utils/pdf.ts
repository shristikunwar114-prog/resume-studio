import html2pdf from 'html2pdf.js';

const PAPER_ID = 'resume-paper';

/**
 * Export the resume paper to PDF.
 *
 * We snapshot the element at its unscaled natural width (794px = A4 width at 96dpi)
 * by temporarily disabling the wrapper's CSS transform, then render through
 * html2pdf which uses html2canvas + jsPDF to produce a multi-page A4 PDF.
 */
export async function downloadPdf(name: string) {
  const el = document.getElementById(PAPER_ID);
  if (!el) {
    console.warn('resume paper element not found');
    return;
  }

  // Clean up the filename
  const safe = (name || 'resume').replace(/[^a-z0-9-_]+/gi, '_').slice(0, 64) || 'resume';

  // Make a clone so we don't disturb visible scaling
  const clone = el.cloneNode(true) as HTMLElement;
  const wrapper = document.createElement('div');
  wrapper.style.cssText =
    'position:fixed;left:-10000px;top:0;width:794px;background:#fff;z-index:-1;';
  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  try {
    await html2pdf()
      .set({
        margin: 0,
        filename: `${safe}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          windowWidth: 794,
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait',
          compress: true,
        },
        pagebreak: { mode: ['css', 'legacy'] },
      })
      .from(clone)
      .save();
  } finally {
    wrapper.remove();
  }
}
