"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import {
    getAdminResource,
    type AdminColumn,
    type AdminField,
    type AdminResourceConfig,
    type RelationKey,
} from "../lib/admin/resources";

type Row = Record<string, unknown>;
type Options = Partial<Record<RelationKey, Array<{ value: string; label: string }>>>;
type FormValues = Record<string, string | boolean>;

function readPath(row: Row, path: string): unknown {
    return path
        .split(".")
        .reduce<unknown>(
            (value, key) =>
                value && typeof value === "object"
                    ? (value as Row)[key]
                    : undefined,
            row,
        );
}

function formatCell(value: unknown, format?: AdminColumn["format"]) {
    if (value === null || value === undefined || value === "") return "—";
    if (format === "boolean")
        return value ? (
            <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-forest-fg">
                Ya
            </span>
        ) : (
            <span className="rounded-full bg-coral-soft px-2.5 py-1 text-xs font-bold text-coral-fg">
                Tidak
            </span>
        );
    if (format === "date")
        return new Date(String(value)).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    if (format === "number") return Number(value).toLocaleString("id-ID");
    return String(value);
}

function toLocalInput(value: unknown) {
    if (!value) return "";
    const date = new Date(String(value));
    const offset = date.getTimezoneOffset() * 60_000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function initialValues(resource: AdminResourceConfig, row: Row | null) {
    const values: FormValues = {};
    for (const field of resource.fields) {
        const value = row?.[field.name];
        switch (field.type) {
            case "boolean":
                values[field.name] = row ? Boolean(value) : true;
                break;
            case "select":
                values[field.name] = String(value ?? field.options?.[0] ?? "");
                break;
            case "datetime":
                values[field.name] = toLocalInput(value);
                break;
            case "lines":
                values[field.name] = Array.isArray(value)
                    ? value.join("\n")
                    : "";
                break;
            default:
                values[field.name] =
                    value === null || value === undefined ? "" : String(value);
        }
    }
    return values;
}

function toPayload(resource: AdminResourceConfig, values: FormValues) {
    const payload: Row = {};
    for (const field of resource.fields) {
        const value = values[field.name];
        if (field.type === "boolean") payload[field.name] = Boolean(value);
        else if (field.type === "number" || field.type === "decimal")
            payload[field.name] =
                value === ""
                    ? field.nullable
                        ? null
                        : undefined
                    : Number(value);
        else if (field.type === "datetime")
            payload[field.name] = value
                ? new Date(String(value)).toISOString()
                : field.nullable
                  ? null
                  : undefined;
        else if (field.type === "lines")
            payload[field.name] = String(value)
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean);
        else if (field.nullable && String(value).trim() === "")
            payload[field.name] = null;
        else payload[field.name] = String(value);
    }
    return payload;
}

const inputClass =
    "w-full rounded-xl border border-line-strong bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/20";

function FieldInput({
    field,
    value,
    options,
    onChange,
}: {
    field: AdminField;
    value: string | boolean;
    options: Options;
    onChange: (value: string | boolean) => void;
}) {
    const id = `field-${field.name}`;
    switch (field.type) {
        case "boolean":
            return (
                <input
                    id={id}
                    type="checkbox"
                    checked={Boolean(value)}
                    onChange={(event) => onChange(event.target.checked)}
                    className="size-5 accent-forest"
                />
            );
        case "textarea":
        case "lines":
            return (
                <textarea
                    id={id}
                    value={String(value)}
                    rows={field.type === "lines" ? 5 : field.max && field.max > 10000 ? 10 : 4}
                    onChange={(event) => onChange(event.target.value)}
                    className={inputClass}
                />
            );
        case "select":
            return (
                <select
                    id={id}
                    value={String(value)}
                    onChange={(event) => onChange(event.target.value)}
                    className={inputClass}
                >
                    {field.options?.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            );
        case "relation":
            return (
                <select
                    id={id}
                    value={String(value)}
                    onChange={(event) => onChange(event.target.value)}
                    className={inputClass}
                >
                    <option value="">Pilih…</option>
                    {(options[field.relation!] ?? []).map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            );
        default:
            return (
                <input
                    id={id}
                    type={
                        field.type === "number" || field.type === "decimal"
                            ? "number"
                            : field.type === "datetime"
                              ? "datetime-local"
                              : field.type === "url"
                                ? "url"
                                : "text"
                    }
                    step={field.type === "decimal" ? "0.1" : undefined}
                    min={field.min}
                    max={field.max && field.type !== "text" ? field.max : undefined}
                    value={String(value)}
                    onChange={(event) => onChange(event.target.value)}
                    className={inputClass}
                />
            );
    }
}

function AdminForm({
    resource,
    row,
    options,
    onSaved,
    onCancel,
}: {
    resource: AdminResourceConfig;
    row: Row | null;
    options: Options;
    onSaved: (message: string) => void;
    onCancel: () => void;
}) {
    const [values, setValues] = useState(() => initialValues(resource, row));
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);

    async function submit(event: React.FormEvent) {
        event.preventDefault();
        setBusy(true);
        setErrors({});
        setMessage("");
        const response = await fetch(
            row
                ? `/api/admin/${resource.key}/${String(row.id)}`
                : `/api/admin/${resource.key}`,
            {
                method: row ? "PATCH" : "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify(toPayload(resource, values)),
            },
        ).catch(() => null);
        const body = await response?.json().catch(() => null);
        setBusy(false);
        if (response?.ok)
            return onSaved(
                row
                    ? `Perubahan ${resource.singular} disimpan.`
                    : `${resource.singular[0].toUpperCase()}${resource.singular.slice(1)} baru ditambahkan.`,
            );
        setErrors(body?.error?.fieldErrors ?? {});
        setMessage(body?.error?.message ?? "Tidak dapat menyimpan data.");
    }

    return (
        <form onSubmit={submit} noValidate>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {resource.fields.map((field) => (
                    <div
                        key={field.name}
                        className={
                            field.wide || field.type === "textarea"
                                ? "sm:col-span-2"
                                : field.type === "boolean"
                                  ? "flex items-center gap-3 self-end pb-2"
                                  : ""
                        }
                    >
                        <label
                            htmlFor={`field-${field.name}`}
                            className={
                                field.type === "boolean"
                                    ? "order-2 text-sm font-semibold text-ink"
                                    : "mb-1.5 block text-sm font-semibold text-ink"
                            }
                        >
                            {field.label}
                        </label>
                        <FieldInput
                            field={field}
                            value={values[field.name]}
                            options={options}
                            onChange={(value) =>
                                setValues((current) => ({
                                    ...current,
                                    [field.name]: value,
                                }))
                            }
                        />
                        {field.help && !errors[field.name] && (
                            <p className="mt-1 text-xs text-ink-muted">
                                {field.help}
                            </p>
                        )}
                        {errors[field.name] && (
                            <p className="mt-1 text-xs font-semibold text-coral-fg">
                                {errors[field.name].join(" ")}
                            </p>
                        )}
                    </div>
                ))}
            </div>
            {message && (
                <p
                    role="alert"
                    className="mt-5 rounded-xl bg-coral-soft px-4 py-3 text-sm font-semibold text-coral-fg"
                >
                    {message}
                </p>
            )}
            <div className="mt-6 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-bold text-ink-soft"
                >
                    Batal
                </button>
                <button
                    type="submit"
                    disabled={busy}
                    className="rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"
                >
                    {busy ? "Menyimpan..." : "Simpan"}
                </button>
            </div>
        </form>
    );
}

export function AdminResource({ resourceKey }: { resourceKey: string }) {
    const resource = getAdminResource(resourceKey)!;
    const [rows, setRows] = useState<Row[]>([]);
    const [options, setOptions] = useState<Options>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const [query, setQuery] = useState("");
    const [editing, setEditing] = useState<{ row: Row | null } | null>(null);
    const [deleting, setDeleting] = useState<Row | null>(null);
    const [deleteError, setDeleteError] = useState("");
    const [deleteBusy, setDeleteBusy] = useState(false);
    const needsOptions = resource.fields.some((f) => f.type === "relation");

    const [reloadKey, setReloadKey] = useState(0);
    const load = () => setReloadKey((key) => key + 1);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [listResponse, optionsResponse] = await Promise.all([
                    fetch(`/api/admin/${resource.key}`),
                    needsOptions ? fetch("/api/admin/options") : null,
                ]);
                const body = await listResponse.json();
                if (!listResponse.ok)
                    throw new Error(
                        body.error?.message ?? "Tidak dapat memuat data.",
                    );
                const optionsBody = optionsResponse?.ok
                    ? await optionsResponse.json()
                    : null;
                if (cancelled) return;
                setRows(body.data);
                if (optionsBody) setOptions(optionsBody.data);
                setError("");
            } catch (reason) {
                if (!cancelled)
                    setError(
                        reason instanceof Error
                            ? reason.message
                            : "Tidak dapat memuat data.",
                    );
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [resource.key, needsOptions, reloadKey]);

    const q = query.trim().toLowerCase();
    const visible = q
        ? rows.filter((row) =>
              resource.columns.some((column) =>
                  String(readPath(row, column.path) ?? "")
                      .toLowerCase()
                      .includes(q),
              ),
          )
        : rows;

    async function confirmDelete() {
        if (!deleting) return;
        setDeleteBusy(true);
        const response = await fetch(
            `/api/admin/${resource.key}/${String(deleting.id)}`,
            { method: "DELETE" },
        ).catch(() => null);
        const body = await response?.json().catch(() => null);
        setDeleteBusy(false);
        if (!response?.ok)
            return setDeleteError(body?.error?.message ?? "Tidak dapat menghapus data.");
        setDeleting(null);
        setNotice(`Data ${resource.singular} dihapus.`);
        load();
    }

    const label = (row: Row) =>
        String(readPath(row, resource.columns[0].path) ?? row.id);

    return (
        <section>
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold tracking-wider text-coral uppercase">
                        Ruang kerja admin · {resource.group}
                    </p>
                    <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">
                        {resource.title}
                    </h1>
                    <p className="mt-2 text-sm text-ink-muted">
                        {resource.description}
                    </p>
                </div>
                {resource.canCreate && (
                    <button
                        type="button"
                        onClick={() => setEditing({ row: null })}
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white"
                    >
                        <Plus size={16} /> Tambah baru
                    </button>
                )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <label className="relative block w-full max-w-sm">
                    <span className="sr-only">Cari {resource.title}</span>
                    <Search
                        size={16}
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
                    />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari…"
                        className={`${inputClass} pl-9`}
                    />
                </label>
                {!loading && !error && (
                    <p className="text-xs font-semibold text-ink-muted">
                        {visible.length} dari {rows.length} data
                    </p>
                )}
            </div>

            {notice && (
                <p
                    role="status"
                    className="mt-4 rounded-xl bg-mint px-4 py-3 text-sm font-semibold text-forest-fg"
                >
                    {notice}
                </p>
            )}

            {loading ? (
                <div className="mt-6 rounded-2xl bg-surface p-8 text-ink-muted">
                    Memuat...
                </div>
            ) : error ? (
                <div
                    role="alert"
                    className="mt-6 rounded-2xl bg-coral-soft p-8 text-coral-fg"
                >
                    {error}
                </div>
            ) : (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-line text-xs tracking-wider text-ink-muted uppercase">
                            <tr>
                                {resource.columns.map((column) => (
                                    <th key={column.path} className="px-5 py-4 whitespace-nowrap">
                                        {column.label}
                                    </th>
                                ))}
                                <th className="px-5 py-4 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visible.map((row) => (
                                <tr
                                    key={String(row.id)}
                                    className="border-b border-line last:border-0"
                                >
                                    {resource.columns.map((column, index) => (
                                        <td
                                            key={column.path}
                                            className={
                                                index === 0
                                                    ? "max-w-xs truncate px-5 py-4 font-semibold text-ink"
                                                    : "px-5 py-4 whitespace-nowrap text-ink-muted"
                                            }
                                        >
                                            {formatCell(
                                                readPath(row, column.path),
                                                column.format,
                                            )}
                                        </td>
                                    ))}
                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setNotice("");
                                                    setEditing({ row });
                                                }}
                                                aria-label={`Ubah ${label(row)}`}
                                                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-forest-fg hover:bg-mint"
                                            >
                                                <Pencil size={13} /> Ubah
                                            </button>
                                            {resource.canDelete && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setNotice("");
                                                        setDeleteError("");
                                                        setDeleting(row);
                                                    }}
                                                    aria-label={`Hapus ${label(row)}`}
                                                    className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-coral-fg hover:bg-coral-soft"
                                                >
                                                    <Trash2 size={13} /> Hapus
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!visible.length && (
                        <p className="p-8 text-center text-ink-muted">
                            {rows.length ? "Tidak ada data yang cocok." : "Belum ada data."}
                        </p>
                    )}
                </div>
            )}

            <Dialog
                open={editing !== null}
                onOpenChange={(open) => !open && setEditing(null)}
            >
                <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[24px] bg-surface p-6 sm:max-w-2xl sm:p-8">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-3xl text-ink">
                            {editing?.row ? `Ubah ${resource.singular}` : `Tambah ${resource.singular}`}
                        </DialogTitle>
                        <DialogDescription className="text-ink-muted">
                            {editing?.row ? label(editing.row) : resource.description}
                        </DialogDescription>
                    </DialogHeader>
                    {editing && (
                        <AdminForm
                            key={String(editing.row?.id ?? "new")}
                            resource={resource}
                            row={editing.row}
                            options={options}
                            onCancel={() => setEditing(null)}
                            onSaved={(message) => {
                                setEditing(null);
                                setNotice(message);
                                load();
                            }}
                        />
                    )}
                </DialogContent>
            </Dialog>

            <Dialog
                open={deleting !== null}
                onOpenChange={(open) => !open && setDeleting(null)}
            >
                <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-[24px] bg-surface p-6 sm:p-8">
                    <DialogHeader>
                        <DialogTitle className="font-serif text-2xl text-ink">
                            Hapus {resource.singular}?
                        </DialogTitle>
                        <DialogDescription className="text-ink-muted">
                            “{deleting ? label(deleting) : ""}” akan dihapus permanen.
                            {resource.deleteWarning ? ` ${resource.deleteWarning}` : ""}
                        </DialogDescription>
                    </DialogHeader>
                    {deleteError && (
                        <p
                            role="alert"
                            className="mt-4 rounded-xl bg-coral-soft px-4 py-3 text-sm font-semibold text-coral-fg"
                        >
                            {deleteError}
                        </p>
                    )}
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setDeleting(null)}
                            className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-bold text-ink-soft"
                        >
                            Batal
                        </button>
                        <button
                            type="button"
                            disabled={deleteBusy}
                            onClick={confirmDelete}
                            className="rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-on-coral disabled:opacity-60"
                        >
                            {deleteBusy ? "Menghapus..." : "Hapus"}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    );
}
