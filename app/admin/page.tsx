"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Background } from "@/components/Background";
import { Header } from "@/components/Header";
import { TradingCard3D } from "@/components/TradingCard3D";
import { enrichCard } from "@/lib/cardUtils";
import { createCreatorAndCard } from "@/lib/cardAdmin";
import { getCreatorsFromSupabase } from "@/lib/creators";
import { getCardsFromSupabase } from "@/lib/supabaseCards";
import { isCurrentUserAdmin } from "@/lib/adminAuth";
import type { CardType, Creator, EnrichedCard, SocialType } from "@/lib/types";

type CreatorMode = "existing" | "new";

type AdminForm = {
  creatorMode: CreatorMode;
  existingCreatorId: string;
  creatorName: string;
  socialType: SocialType;
  socialUrl: string;
  title: string;
  cardNumber: string;
  type: CardType;
  bio: string;
  frontImage: string;
  backImage: string;
  frontFile: File | null;
  backFile: File | null;
};

function createEmptyForm(creators: Creator[]): AdminForm {
  const firstCreator = creators[0];

  return {
    creatorMode: firstCreator ? "existing" : "new",
    existingCreatorId: firstCreator?.id ?? "",
    creatorName: firstCreator?.displayName ?? "",
    socialType: firstCreator?.socialType ?? "instagram",
    socialUrl: firstCreator?.socialUrl ?? "",
    title: "",
    cardNumber: "",
    type: "individual",
    bio: "",
    frontImage: "",
    backImage: "",
    frontFile: null,
    backFile: null,
  };
}

export default function AdminPage() {
  const router = useRouter();

  const [isCheckingAdmin, setIsCheckingAdmin] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [creators, setCreators] = useState<Creator[]>([]);
  const [cards, setCards] = useState<EnrichedCard[]>([]);
  const [form, setForm] = useState<AdminForm>(() => createEmptyForm([]));

  useEffect(() => {
    async function checkAdminAccess() {
      const allowed = await isCurrentUserAdmin();

      if (!allowed) {
        router.push("/login");
        return;
      }

      setIsAdmin(true);
      setIsCheckingAdmin(false);
    }

    checkAdminAccess();
  }, [router]);

  const loadAdminData = useCallback(async () => {
    setIsLoadingData(true);

    try {
      const [creatorsFromDb, cardsFromDb] = await Promise.all([
        getCreatorsFromSupabase(),
        getCardsFromSupabase(),
      ]);

      setCreators(creatorsFromDb);
      setCards(cardsFromDb);
      setForm(createEmptyForm(creatorsFromDb));
    } catch (error) {
      console.error("Could not load admin data", error);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin, loadAdminData]);

  const previewCreator: Creator = useMemo(() => {
    if (form.creatorMode === "existing") {
      return (
        creators.find((creator) => creator.id === form.existingCreatorId) ?? {
          id: "preview-empty",
          displayName: "No creator selected",
          socialType: "other",
          socialUrl: "",
        }
      );
    }

    return {
      id: "preview-new-creator",
      displayName: form.creatorName || "New Creator / Group",
      socialType: form.socialType,
      socialUrl: form.socialUrl,
    };
  }, [creators, form]);

  const previewCard = useMemo(() => {
    return enrichCard(
      {
        id: "preview-card",
        creatorId: previewCreator.id,
        title: form.title || "New GHGB Card",
        cardNumber: form.cardNumber || "GHGB-000",
        type: form.type,
        bio: form.bio || "New community trading card.",
        hasCard: false,
        frontImage: form.frontImage,
        backImage: form.backImage,
      },
      [previewCreator]
    );
  }, [form, previewCreator]);

  function updateField<K extends keyof AdminForm>(field: K, value: AdminForm[K]) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function selectExistingCreator(creatorId: string) {
    const creator = creators.find((item) => item.id === creatorId);

    setForm((current) => ({
      ...current,
      creatorMode: "existing",
      existingCreatorId: creatorId,
      creatorName: creator?.displayName ?? "",
      socialType: creator?.socialType ?? "instagram",
      socialUrl: creator?.socialUrl ?? "",
    }));
  }

  function useExistingCreatorMode() {
    const firstCreator = creators[0];

    if (!firstCreator) {
      useNewCreatorMode();
      return;
    }

    setForm((current) => ({
      ...current,
      creatorMode: "existing",
      existingCreatorId: firstCreator.id,
      creatorName: firstCreator.displayName,
      socialType: firstCreator.socialType,
      socialUrl: firstCreator.socialUrl,
    }));
  }

  function useNewCreatorMode() {
    setForm((current) => ({
      ...current,
      creatorMode: "new",
      existingCreatorId: "",
      creatorName: "",
      socialType: "instagram",
      socialUrl: "",
    }));
  }

  async function submitCard(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.frontFile || !form.backFile) {
      alert("Please upload both front and back card images.");
      return;
    }

    try {
      await createCreatorAndCard({
        creatorMode: form.creatorMode,
        existingCreatorId: form.existingCreatorId,
        creatorName: form.creatorName,
        socialType: form.socialType,
        socialUrl: form.socialUrl,
        title: form.title,
        cardNumber: form.cardNumber,
        type: form.type,
        bio: "",
        frontFile: form.frontFile,
        backFile: form.backFile,
      });

      alert("Card created successfully.");
      await loadAdminData();
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "Could not create card.");
    }
  }

  if (isCheckingAdmin || isLoadingData) {
    return (
      <main className="relative min-h-screen overflow-x-hidden bg-[#070b09] p-8 text-zinc-100">
        <Background />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-emerald-300">
            {isCheckingAdmin ? "Checking admin access..." : "Loading admin data..."}
          </p>
        </div>
      </main>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#070b09] text-zinc-100">
      <Background />

      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <Header isSignedIn />

        <section className="py-12">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-emerald-300">
              Admin console
            </p>

            <h1 className="mt-3 text-5xl font-black leading-tight md:text-6xl">
              Add a new card to a creator account.
            </h1>

            <p className="mt-4 text-lg text-zinc-300">
              Choose an existing creator/group or create a new creator account before adding the card.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <form
              onSubmit={submitCard}
              className="rounded-[2rem] border border-zinc-800 bg-zinc-950/85 p-6 shadow-xl"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
                  <p className="mb-3 text-sm font-black text-zinc-300">
                    Creator source
                  </p>

                  <div className="grid gap-2 md:grid-cols-2">
                    <button
                      type="button"
                      disabled={creators.length === 0}
                      onClick={useExistingCreatorMode}
                      className={`rounded-2xl px-4 py-3 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        form.creatorMode === "existing"
                          ? "bg-emerald-400 text-zinc-950"
                          : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                      }`}
                    >
                      Use existing creator
                    </button>

                    <button
                      type="button"
                      onClick={useNewCreatorMode}
                      className={`rounded-2xl px-4 py-3 text-sm font-black transition ${
                        form.creatorMode === "new"
                          ? "bg-emerald-400 text-zinc-950"
                          : "bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                      }`}
                    >
                      Create new creator / group
                    </button>
                  </div>
                </div>

                {form.creatorMode === "existing" && (
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-sm font-black text-zinc-300">
                      Existing creator / group
                    </span>

                    <select
                      className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 focus:ring-4"
                      value={form.existingCreatorId}
                      onChange={(event) => selectExistingCreator(event.target.value)}
                    >
                      {creators.map((creator) => (
                        <option key={creator.id} value={creator.id}>
                          {creator.displayName} — {creator.socialType}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <AdminField
                  label="Creator account name"
                  value={form.creatorName}
                  onChange={(value) => updateField("creatorName", value)}
                  placeholder="Phobos Random"
                  required
                  disabled={form.creatorMode === "existing"}
                />

                <label className="block">
                  <span className="mb-2 block text-sm font-black text-zinc-300">
                    Social platform
                  </span>

                  <select
                    disabled={form.creatorMode === "existing"}
                    className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60"
                    value={form.socialType}
                    onChange={(event) =>
                      updateField("socialType", event.target.value as SocialType)
                    }
                  >
                    <option value="instagram">Instagram</option>
                    <option value="facebook">Facebook</option>
                    <option value="x">X / Twitter</option>
                    <option value="tiktok">TikTok</option>
                    <option value="youtube">YouTube</option>
                    <option value="website">Website</option>
                    <option value="other">Other</option>
                  </select>
                </label>

                <AdminField
                  label="Social profile URL"
                  value={form.socialUrl}
                  onChange={(value) => updateField("socialUrl", value)}
                  placeholder="https://instagram.com/phobosrandom"
                  disabled={form.creatorMode === "existing"}
                />

                <label className="block">
                  <span className="mb-2 block text-sm font-black text-zinc-300">
                    Card type
                  </span>

                  <select
                    className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 focus:ring-4"
                    value={form.type}
                    onChange={(event) =>
                      updateField("type", event.target.value as CardType)
                    }
                  >
                    <option value="individual">Individual</option>
                    <option value="group">Group</option>
                    <option value="variant">Variant</option>
                    <option value="event">Event</option>
                  </select>
                </label>

                <AdminField
                  label="Card title"
                  value={form.title}
                  onChange={(value) => updateField("title", value)}
                  placeholder="Machado Variant"
                  required
                />

                <label className="block">
                    <span className="mb-2 block text-sm font-black text-zinc-300">
                        Card number
                    </span>

                    <div className="flex rounded-2xl border border-zinc-700 bg-zinc-900 ring-emerald-400/40 focus-within:ring-4">
                        <span className="flex items-center rounded-l-2xl border-r border-zinc-700 px-4 font-black text-emerald-300">
                        GHGB-
                        </span>

                        <input
                        required
                        className="w-full rounded-r-2xl bg-transparent px-4 py-3 text-zinc-100 outline-none placeholder:text-zinc-600"
                        value={form.cardNumber.replace(/^GHGB-/i, "")}
                        onChange={(event) =>
                            updateField("cardNumber", `GHGB-${event.target.value}`)
                        }
                        placeholder="092"
                        />
                    </div>
                </label>

                <ImageDropZone
                  label="Front card image"
                  value={form.frontImage}
                  onChange={(value, file) => {
                    updateField("frontImage", value);
                    updateField("frontFile", file);
                  }}
                />

                <ImageDropZone
                  label="Back card image"
                  value={form.backImage}
                  onChange={(value, file) => {
                    updateField("backImage", value);
                    updateField("backFile", file);
                  }}
                />
              </div>

              <button className="mt-6 rounded-2xl bg-red-600 px-6 py-3 font-black text-white shadow-lg shadow-red-950/50 transition hover:bg-red-500">
                Add card
              </button>
            </form>

            <aside className="rounded-[2rem] border border-emerald-400/20 bg-zinc-950/85 p-6 shadow-xl">
              <h2 className="text-2xl font-black">Live preview</h2>

              <p className="mt-2 text-sm text-zinc-400">
                Upload front and back images to preview the card.
              </p>

              <div className="mt-6">
                {form.frontImage && form.backImage ? (
                  <TradingCard3D card={previewCard} displayOnly />
                ) : (
                  <div className="grid aspect-[744/1039] w-full max-w-[260px] place-items-center rounded-[1.35rem] border border-dashed border-zinc-700 bg-zinc-950 text-center text-sm text-zinc-500">
                    No card images selected yet.
                  </div>
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4 text-sm text-zinc-300">
                <p className="font-black text-emerald-300">Supabase upload</p>
                <p className="mt-2">
                  Images are uploaded to Storage, then the returned URLs are saved in the cards table.
                </p>
              </div>
            </aside>
          </div>

          <section className="mt-10 rounded-[2rem] border border-zinc-800 bg-zinc-950/85 p-6">
            <h2 className="text-2xl font-black">Current cards</h2>

            <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-900 text-zinc-400">
                  <tr>
                    <th className="p-3">Card number</th>
                    <th className="p-3">Title</th>
                    <th className="p-3">Creator</th>
                    <th className="p-3">Social</th>
                    <th className="p-3">Type</th>
                  </tr>
                </thead>

                <tbody>
                  {cards.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-zinc-500">
                        No cards have been added yet.
                      </td>
                    </tr>
                  ) : (
                    cards.map((card) => (
                      <tr key={card.id} className="border-t border-zinc-800">
                        <td className="p-3 font-bold text-red-300">
                          {card.cardNumber}
                        </td>
                        <td className="p-3">{card.title}</td>
                        <td className="p-3 text-emerald-300">
                          {card.creator.displayName}
                        </td>
                        <td className="p-3 text-zinc-400">
                          {card.creator.socialType}
                        </td>
                        <td className="p-3 capitalize text-zinc-400">
                          {card.type}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}

type AdminFieldProps = {
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
};

function AdminField({
  label,
  value,
  placeholder,
  required = false,
  disabled = false,
  onChange,
}: AdminFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-zinc-300">
        {label}
      </span>

      <input
        required={required}
        disabled={disabled}
        className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none ring-emerald-400/40 placeholder:text-zinc-600 focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

function ImageDropZone({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string, file: File) => void;
}) {
  function handleFile(file: File) {
    const previewUrl = URL.createObjectURL(file);
    onChange(previewUrl, file);
  }

  return (
    <label className="block rounded-2xl border border-dashed border-zinc-700 bg-zinc-900 p-4">
      <span className="mb-3 block text-sm font-black text-zinc-300">
        {label}
      </span>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const file = event.dataTransfer.files?.[0];
          if (file) handleFile(file);
        }}
        className="grid h-64 cursor-pointer place-items-center rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-center text-sm text-zinc-400 transition hover:border-emerald-400/40"
      >
        {value ? (
          <img
            src={value}
            alt=""
            className="max-h-40 rounded-xl object-contain"
          />
        ) : (
          <span>Drop image here or click to choose</span>
        )}
      </div>
    </label>
  );
}