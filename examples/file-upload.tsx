"use client";
import { FileUpload } from "../packages/ui/src/components/file-upload";
import { Field } from "../packages/ui/src/components/field";

// Stands in for your own upload code: it only reports progress.
function pretendUpload(_file: File, report: (progress: number) => void) {
  return new Promise<void>((resolve) => {
    let progress = 0;
    const timer = setInterval(() => {
      progress += 20;
      report(progress);
      if (progress >= 100) {
        clearInterval(timer);
        resolve();
      }
    }, 300);
  });
}

export default function FileUploadExample() {
  return (
    <div className="grid max-w-lg gap-6">
      <Field>
        <Field.Label>Attachments</Field.Label>
        <FileUpload name="attachments" accept=".pdf,image/*" maxSize={5_000_000} maxFiles={4} onUpload={pretendUpload} />
        <Field.Description>PDFs and pictures. You can also paste a screenshot.</Field.Description>
      </Field>
    </div>
  );
}
