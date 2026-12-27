export async function exportPagesToPdf(pageHtmlBlocks, filename) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  if (document.fonts) {
    await document.fonts.ready;
  }

  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pdfW = doc.internal.pageSize.getWidth();
  const pdfH = doc.internal.pageSize.getHeight();

  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-99999px';
  host.style.top = '0';
  host.style.width = '794px';
  host.style.background = '#FFFFFF';
  host.style.zIndex = '-1';
  document.body.appendChild(host);

  try {
    for (let i = 0; i < pageHtmlBlocks.length; i += 1) {
      host.innerHTML = pageHtmlBlocks[i];
      const target = host.firstElementChild;
      const canvas = await html2canvas(target, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFFFFF',
      });
      const imgData = canvas.toDataURL('image/png');
      if (i > 0) doc.addPage();
      doc.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
    }
    doc.save(filename);
  } finally {
    document.body.removeChild(host);
  }
}
