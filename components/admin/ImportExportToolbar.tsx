"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type EntityType = "products" | "orders";

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function ImportExportToolbar({
  entity,
  selectedIds = [],
}: {
  entity: EntityType;
  selectedIds?: string[];
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState<"export-json" | "export-csv" | "import" | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const basePath = `/api/${entity}`;
  const entityLabel = entity === "products" ? "Products" : "Orders";
  const selectionSuffix =
    selectedIds.length > 0 ? `-${selectedIds.length}-selected` : "-all";

  const handleExport = async (format: "json" | "csv") => {
    setLoading(format === "json" ? "export-json" : "export-csv");
    setError("");
    setMessage("");

    try {
      const params = new URLSearchParams({ format });
      if (selectedIds.length > 0) {
        params.set("ids", selectedIds.join(","));
      }

      const response = await fetch(`${basePath}/export?${params.toString()}`);
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? `Failed to export ${entityLabel.toLowerCase()}.`);
        return;
      }

      const blob = await response.blob();
      const date = new Date().toISOString().slice(0, 10);
      downloadBlob(blob, `${entity}${selectionSuffix}-${date}.${format}`);
      setMessage(
        selectedIds.length > 0
          ? `Exported ${selectedIds.length} selected ${entityLabel.toLowerCase()}.`
          : `Exported all ${entityLabel.toLowerCase()}.`
      );
    } catch {
      setError(`Failed to export ${entityLabel.toLowerCase()}.`);
    } finally {
      setLoading(null);
    }
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading("import");
    setError("");
    setMessage("");

    try {
      const content = await file.text();
      const isCsv = file.name.toLowerCase().endsWith(".csv");
      const format = isCsv ? "csv" : "json";

      const payload = isCsv
        ? { format: "csv", content }
        : { format: "json", data: JSON.parse(content) };

      const response = await fetch(`${basePath}/import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        error?: string;
        created?: number;
        updated?: number;
        skipped?: number;
        errors?: string[];
        total?: number;
      };

      if (!response.ok) {
        setError(data.error ?? `Failed to import ${entityLabel.toLowerCase()}.`);
        return;
      }

      const summary =
        entity === "products"
          ? `Imported ${data.created ?? 0} new and updated ${data.updated ?? 0} products.`
          : `Imported ${data.created ?? 0} orders. Skipped ${data.skipped ?? 0} duplicates.`;

      setMessage(summary);

      if (data.errors?.length) {
        setError(data.errors.slice(0, 5).join(" "));
      }

      router.refresh();
    } catch {
      setError("Invalid import file. Use a JSON or CSV export from this admin panel.");
    } finally {
      setLoading(null);
      event.target.value = "";
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[#1a2744]">Import / Export</h2>
          <p className="mt-1 text-xs text-gray-500">
            Download all {entityLabel.toLowerCase()} data or import a backup file.
            {selectedIds.length > 0
              ? ` Export will include ${selectedIds.length} selected item(s).`
              : " Export includes every field."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleExport("json")}
            disabled={loading !== null}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            {loading === "export-json" ? "Exporting..." : "Export JSON"}
          </button>
          <button
            type="button"
            onClick={() => handleExport("csv")}
            disabled={loading !== null}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            {loading === "export-csv" ? "Exporting..." : "Export CSV"}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading !== null}
            className="rounded-lg bg-[#1a2744] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0f1a2e] disabled:opacity-50"
          >
            {loading === "import" ? "Importing..." : "Import File"}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,.csv,application/json,text/csv"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {message && (
        <p className="mt-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
          {message}
        </p>
      )}
      {error && (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
