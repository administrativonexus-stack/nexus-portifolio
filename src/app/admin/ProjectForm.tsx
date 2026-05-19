"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import type { Project, Category } from "@/data/projects";
import { CATEGORIES } from "@/data/projects";

type FormProject = Omit<Project, "results"> & {
  results: { label: string; value: string }[];
};

interface ProjectFormProps {
  initial?: Partial<FormProject>;
  mode: "new" | "edit";
}

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function ImageUpload({
  label,
  value,
  slug,
  type,
  onChange,
}: {
  label: string;
  value: string;
  slug: string;
  type: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("slug", slug || "temp");
    fd.append("type", type);

    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) onChange(data.url);
    setUploading(false);
  }

  return (
    <div>
      <label className="block text-xs text-[#888] uppercase tracking-widest mb-2">{label}</label>
      <div
        className="relative border-2 border-dashed border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-[#c8f542]/40 transition-colors"
        style={{ minHeight: 120 }}
        onClick={() => inputRef.current?.click()}
      >
        {value ? (
          <div className="relative w-full h-40">
            <Image src={value} alt={label} fill className="object-cover" sizes="600px" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-xs text-white font-medium">Trocar imagem</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-28 text-[#888]">
            {uploading ? (
              <span className="text-xs">Enviando...</span>
            ) : (
              <>
                <span className="text-2xl mb-1">+</span>
                <span className="text-xs">Clique para enviar</span>
                <span className="text-[10px] mt-1 text-[#555]">JPG, PNG, WebP</span>
              </>
            )}
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}

export default function ProjectForm({ initial, mode }: ProjectFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState("");

  const [slug, setSlug]             = useState(initial?.slug ?? "");
  const [slugManual, setSlugManual] = useState(mode === "edit");
  const [title, setTitle]           = useState(initial?.title ?? "");
  const [category, setCategory]     = useState<Category>(initial?.category ?? "Websites");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [client, setClient]         = useState(initial?.client ?? "");
  const [objective, setObjective]   = useState(initial?.objective ?? "");
  const [challenge, setChallenge]   = useState(initial?.challenge ?? "");
  const [solution, setSolution]     = useState(initial?.solution ?? "");
  const [results, setResults]       = useState<{ label: string; value: string }[]>(
    initial?.results ?? [{ label: "", value: "" }]
  );
  const [thumbnail, setThumbnail]   = useState(initial?.thumbnail ?? "");
  const [heroImage, setHeroImage]   = useState(initial?.heroImage ?? "");
  const [gallery, setGallery]       = useState<string[]>(initial?.gallery ?? []);

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!slugManual) setSlug(slugify(val));
  }

  function addResult() {
    setResults((r) => [...r, { label: "", value: "" }]);
  }

  function removeResult(i: number) {
    setResults((r) => r.filter((_, idx) => idx !== i));
  }

  function updateResult(i: number, key: "label" | "value", val: string) {
    setResults((r) => r.map((item, idx) => (idx === i ? { ...item, [key]: val } : item)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload: Project = {
      slug, title, category, description,
      thumbnail, heroImage, gallery,
      client, objective, challenge, solution,
      results: results.filter((r) => r.label || r.value),
    };

    const url = mode === "new"
      ? "/api/admin/projects"
      : `/api/admin/projects/${initial?.slug}`;

    const res = await fetch(url, {
      method: mode === "new" ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? "Erro ao salvar.");
    }
  }

  const inputCls = "w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm text-[#f5f2ed] outline-none focus:border-[#c8f542] transition-colors resize-none";
  const labelCls = "block text-xs text-[#888] uppercase tracking-widest mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-10">

      {/* ── Informações básicas ─────────────────────────────── */}
      <section className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 space-y-6">
        <h2 className="font-syne font-bold text-base text-[#f5f2ed] mb-2">Informações básicas</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelCls}>Título *</label>
            <input
              className={inputCls}
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              required
              placeholder="Barbearia Premium"
            />
          </div>
          <div>
            <label className={labelCls}>Slug (URL) *</label>
            <input
              className={inputCls}
              value={slug}
              onChange={(e) => { setSlug(e.target.value); setSlugManual(true); }}
              required
              placeholder="barbearia-premium"
              pattern="[a-z0-9-]+"
              title="Apenas letras minúsculas, números e hífens"
              disabled={mode === "edit"}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelCls}>Categoria *</label>
            <select
              className={inputCls}
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              required
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Cliente / Segmento</label>
            <input
              className={inputCls}
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Santorini Barbearia"
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Descrição curta</label>
          <textarea
            className={inputCls}
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Resumo exibido no card do portfólio"
          />
        </div>
      </section>

      {/* ── Conteúdo editorial ──────────────────────────────── */}
      <section className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 space-y-6">
        <h2 className="font-syne font-bold text-base text-[#f5f2ed] mb-2">Conteúdo editorial</h2>

        {[
          { label: "Objetivo", value: objective, set: setObjective },
          { label: "Desafio", value: challenge, set: setChallenge },
          { label: "Solução", value: solution,  set: setSolution  },
        ].map(({ label, value, set }) => (
          <div key={label}>
            <label className={labelCls}>{label}</label>
            <textarea
              className={inputCls}
              rows={3}
              value={value}
              onChange={(e) => set(e.target.value)}
            />
          </div>
        ))}
      </section>

      {/* ── Resultados ──────────────────────────────────────── */}
      <section className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 space-y-4">
        <h2 className="font-syne font-bold text-base text-[#f5f2ed] mb-2">Resultados / Métricas</h2>

        {results.map((r, i) => (
          <div key={i} className="flex gap-3 items-center">
            <input
              className={`${inputCls} flex-1`}
              placeholder="Label (ex: Aumento em vendas)"
              value={r.label}
              onChange={(e) => updateResult(i, "label", e.target.value)}
            />
            <input
              className={`${inputCls} w-32`}
              placeholder="Valor (ex: +320%)"
              value={r.value}
              onChange={(e) => updateResult(i, "value", e.target.value)}
            />
            <button
              type="button"
              onClick={() => removeResult(i)}
              className="text-[#888] hover:text-red-400 transition-colors text-lg leading-none shrink-0"
            >
              ×
            </button>
          </div>
        ))}

        {results.length < 6 && (
          <button
            type="button"
            onClick={addResult}
            className="text-xs text-[#c8f542] hover:underline mt-2"
          >
            + Adicionar métrica
          </button>
        )}
      </section>

      {/* ── Imagens ─────────────────────────────────────────── */}
      <section className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 space-y-6">
        <h2 className="font-syne font-bold text-base text-[#f5f2ed] mb-2">Imagens</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ImageUpload
            label="Thumbnail do card *"
            value={thumbnail}
            slug={slug}
            type="thumbnail"
            onChange={setThumbnail}
          />
          <ImageUpload
            label="Imagem hero *"
            value={heroImage}
            slug={slug}
            type="hero"
            onChange={setHeroImage}
          />
        </div>

        <div>
          <label className={labelCls}>Galeria (até 4 imagens)</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <ImageUpload
                key={i}
                label={`Galeria ${i + 1}`}
                value={gallery[i] ?? ""}
                slug={slug}
                type={`gallery-${i + 1}`}
                onChange={(url) => {
                  const next = [...gallery];
                  next[i] = url;
                  setGallery(next);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Ações ───────────────────────────────────────────── */}
      {error && (
        <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={saving}
          className="bg-[#c8f542] text-[#0d0d0d] font-syne font-bold px-8 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {saving ? "Salvando..." : mode === "new" ? "Criar Projeto" : "Salvar Alterações"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="text-sm text-[#888] hover:text-[#f5f2ed] transition-colors px-4"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
