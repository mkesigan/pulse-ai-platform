import jsPDF from "jspdf";

export async function exportReportPDF(
  report: any
) {

  const pdf =
    new jsPDF();

  pdf.setFontSize(
    22
  );

  pdf.text(
    "PulseAI Report",
    20,
    20
  );

  pdf.setFontSize(
    12
  );

  pdf.text(
    `Symbol: ${report.symbol}`,
    20,
    40
  );

  pdf.text(
    `Risk: ${report.risk_level}`,
    20,
    50
  );

  pdf.text(
    `Recommendation: ${report.recommendation}`,
    20,
    60
  );

  pdf.text(
    "Summary:",
    20,
    80
  );

  pdf.text(
    report.summary,
    20,
    90,
    {
      maxWidth: 170,
    }
  );

  pdf.save(
    `${report.symbol}-report.pdf`
  );

}

export async function exportReportCSV(
  report: any
) {

  const csv =

`Symbol,Risk,Recommendation
${report.symbol},${report.risk_level},${report.recommendation}

Summary
"${report.summary}"`;

  const blob =
    new Blob(
      [csv],
      {
        type:
          "text/csv;charset=utf-8;",
      }
    );

  const url =
    window.URL.createObjectURL(
      blob
    );

  const link =
    document.createElement(
      "a"
    );

  link.href =
    url;

  link.download =
    `${report.symbol}-report.csv`;

  link.click();

}