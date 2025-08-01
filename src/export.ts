import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { saveAs } from "file-saver";

export function exportPDF() {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["Month", "Users", "Revenue"]],
    body: [
      ["Jan", 400, 2400],
      ["Feb", 300, 2210],
      // ...
    ],
  });
  doc.save("analytics.pdf");
}
export function exportCSV() {
  const csvContent = [
    ["Month,Users,Revenue"],
    ["Jan,400,2400"],
    ["Feb,300,2210"],
    // ...
  ].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  saveAs(blob, "analytics.csv");
}
