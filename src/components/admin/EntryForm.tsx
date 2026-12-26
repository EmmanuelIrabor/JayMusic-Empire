"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PageFrame } from "@/components/ui/PageFrame";
import { TrackList } from "@/components/ui/TrackList";

export type Field = { name: string; label: string; placeholder?: string; multiline?: boolean; options?: string[] };

const parseTracks = (value = "") =>
  value
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => line.split("|").map((part) => part.trim()))
    .map(([title, time = ""]) => [title, time]);

export function EntryForm({ title, meta, fields }: Readonly<{ title: string; meta: string; fields: Field[] }>) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [image, setImage] = useState({ url: "", file: "" });
  const [entry, setEntry] = useState("");

  useEffect(() => () => URL.revokeObjectURL(image.url), [image.url]);

  const update = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setEntry("");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const defaults = Object.fromEntries(fields.map(({ name, options }) => [name, options?.[0] ?? ""]));
    setEntry(JSON.stringify({ ...defaults, ...values, image: image.file, tracks: parseTracks(values.tracks) }, null, 2));
  };

  return (
    <PageFrame title={title} meta={meta}>
      <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-start">
        <form onSubmit={submit} className="flex flex-col gap-4">
          <h2 className="type-headline-lg uppercase text-action">{title}</h2>
          {fields.map(({ name, label, placeholder, multiline, options }) => {
            const props = {
              className: "input",
              value: values[name] ?? options?.[0] ?? "",
              onChange: (event: { target: { value: string } }) => update(name, event.target.value),
            };
            return (
              <label key={name} className="field">
                <span className="label">{label}</span>
                {options ? (
                  <select {...props}>
                    {options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                ) : multiline ? (
                  <textarea {...props} required={name !== "tracks"} />
                ) : (
                  <input {...props} required placeholder={placeholder} />
                )}
              </label>
            );
          })}
          <label className="field">
            <span className="label">Image</span>
            <input
              className="input"
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];
                setImage(file ? { url: URL.createObjectURL(file), file: file.name } : { url: "", file: "" });
                setEntry("");
              }}
            />
          </label>
          <button type="submit" className="btn btn-primary">Create Entry</button>
          {entry && (
            <div className="card" role="status">
              <pre className="label overflow-x-auto !normal-case">{entry}</pre>
              <button type="button" className="btn btn-secondary" onClick={() => navigator.clipboard.writeText(entry)}>Copy</button>
            </div>
          )}
        </form>
        <article className="card lg:sticky lg:top-28">
          <p className="label">Preview · {values.code || "JME-000"}</p>
          {image.url ? (
            <img src={image.url} alt="Selected preview" className="aspect-[4/3] w-full border border-line object-cover" />
          ) : (
            <div className="label grid aspect-[4/3] place-items-center border border-line">No image</div>
          )}
          <h3 className="type-headline-lg uppercase text-action">{values.name || values.title || "Untitled"}</h3>
          <p className="label">{values.genre || values.artist}</p>
          <p className="type-body-md text-muted">{values.bio}</p>
          <TrackList tracks={parseTracks(values.tracks)} />
        </article>
      </div>
    </PageFrame>
  );
}
