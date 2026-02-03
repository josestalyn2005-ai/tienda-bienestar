"use client";

import React, { useEffect, useMemo, useState } from "react";

type Category =
  | "Digestión"
  | "Energía"
  | "Control"
  | "Belleza"
  | "Deportivo"
  | "Infantil"
  | "Sueño"
  | "General";

type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  benefits: string[];
  usage: string;
  ingredients?: string;
  warnings: string;
  tags?: ("Nuevo" | "Más vendido")[];
  active: boolean;
  images: string[]; // URLs
};

type CartItem = { product: Product; qty: number };

const WHATSAPP_NUMBER = "593 980905054"; // <-- CAMBIA ESTO (con código país)
const BRAND_NAME = "Naturebap"; // <-- CAMBIA ESTO

// Imágenes demo (puedes reemplazar por tus fotos)
const img = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=1200&q=80`;

const SEED_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Aloe Digest Pro",
    price: 35,
    category: "Digestión",
    description: "Apoyo diario para la digestión y bienestar intestinal.",
    benefits: ["Sensación de ligereza", "Rutina digestiva", "Fórmula suave"],
    usage: "Tomar 1 porción al día con agua.",
    ingredients: "Aloe (extracto) + soporte botánico.",
    warnings:
      "Producto de bienestar. No reemplaza tratamiento médico. Si estás embarazada o con medicación, consulta a un profesional.",
    tags: ["Más vendido"],
    active: true,
    images: [img("photo-1540555700478-4be289fbecef")],
  },
  {
    id: "p2",
    name: "Fiber Clean",
    price: 29,
    category: "Digestión",
    description: "Fibra para acompañar hábitos saludables.",
    benefits: ["Apoya la regularidad", "Mejor rutina diaria", "Sacia"],
    usage: "Mezclar 1 scoop en agua o jugo.",
    warnings:
      "Producto de bienestar. Mantén hidratación. Consulta si tienes condición médica.",
    tags: ["Nuevo"],
    active: true,
    images: [img("photo-1543363366-0a3fc4a8425b")],
  },
  {
    id: "p3",
    name: "Extreme Energy",
    price: 39,
    category: "Energía",
    description: "Energía para tu rutina (sin estilo agresivo).",
    benefits: ["Enfoque", "Rendimiento", "Rutina activa"],
    usage: "1 porción antes de actividad o en la mañana.",
    warnings:
      "Evita si eres sensible a estimulantes. No usar en menores. Consulta si tienes condición médica.",
    tags: ["Más vendido"],
    active: true,
    images: [img("photo-1526402460102-41b0b4b6d5b8")],
  },
  {
    id: "p4",
    name: "Focus & Drive",
    price: 33,
    category: "Energía",
    description: "Apoyo suave para concentración y productividad.",
    benefits: ["Claridad", "Constancia", "Ritmo estable"],
    usage: "1 cápsula al día con alimentos.",
    warnings:
      "Producto de bienestar. Consulta si estás embarazada o con medicación.",
    active: true,
    images: [img("photo-1524594227084-8b1c7f1b0b52")],
  },
  {
    id: "p5",
    name: "Duo Reductor 15 días",
    price: 83,
    category: "Control",
    description:
      "Pack para acompañar objetivos (control de hábitos + estilo de vida).",
    benefits: ["Rutina", "Disciplina", "Acompaña objetivos"],
    usage: "Según indicación del pack (mañana/noche).",
    warnings:
      "No promesas médicas. Resultados dependen de hábitos. Consulta a un profesional si tienes condición médica.",
    tags: ["Más vendido"],
    active: true,
    images: [img("photo-1514995669114-6081e934b693")],
  },
  {
    id: "p6",
    name: "Fem Balance",
    price: 35,
    category: "Belleza",
    description: "Apoyo de bienestar femenino (rutina y balance).",
    benefits: ["Rutina", "Bienestar", "Acompaña tu día a día"],
    usage: "1 porción diaria con agua.",
    warnings:
      "Producto de bienestar. Consulta si estás embarazada/lactando o con medicación.",
    active: true,
    images: [img("photo-1522335789203-aabd1fc54bc9")],
  },
  {
    id: "p7",
    name: "Glow Collagen",
    price: 41,
    category: "Belleza",
    description: "Colágeno para rutina de cuidado (bienestar).",
    benefits: ["Rutina beauty", "Constancia", "Apoyo diario"],
    usage: "1 scoop al día en agua o smoothie.",
    warnings:
      "Producto de bienestar. No reemplaza una dieta equilibrada.",
    tags: ["Nuevo"],
    active: true,
    images: [img("photo-1502741338009-cac2772e18bc")],
  },
  {
    id: "p8",
    name: "NutriBap Premium",
    price: 45,
    category: "Deportivo",
    description: "Proteína para acompañar tu entrenamiento.",
    benefits: ["25g proteína*", "Rutina post-entreno", "Sabor suave"],
    usage: "1 scoop post-entreno o en desayuno.",
    warnings:
      "*Valor referencial. Producto de bienestar. Consulta si tienes restricciones alimentarias.",
    tags: ["Más vendido"],
    active: true,
    images: [img("photo-1579722821273-0f6c7d44362f")],
  },
  {
    id: "p9",
    name: "Creatine Plus",
    price: 32,
    category: "Deportivo",
    description: "Creatina para rendimiento (uso continuo).",
    benefits: ["Rendimiento", "Fuerza", "Constancia"],
    usage: "3–5g diarios según rutina.",
    warnings:
      "Producto de bienestar. Mantén hidratación. Consulta si tienes condición renal u otra condición médica.",
    active: true,
    images: [img("photo-1514995669114-6081e934b693")],
  },
  {
    id: "p10",
    name: "Hydra Electro",
    price: 27,
    category: "Deportivo",
    description: "Electrolitos para hidratación diaria.",
    benefits: ["Hidratación", "Recuperación", "Sabor ligero"],
    usage: "1 porción en agua durante el día o entrenamiento.",
    warnings:
      "Producto de bienestar. Consulta si sigues dieta controlada en sodio.",
    active: true,
    images: [img("photo-1526402460102-41b0b4b6d5b8")],
  },
  {
    id: "p11",
    name: "Nutri Shake Kids",
    price: 29,
    category: "Infantil",
    description: "Batido para apoyar rutina alimentaria infantil.",
    benefits: ["Complemento", "Sabor amigable", "Rutina"],
    usage: "Según edad y recomendación. 1 porción al día.",
    warnings:
      "Para uso infantil con supervisión. No sustituye comidas principales. Consulta si hay alergias.",
    active: true,
    images: [img("photo-1543363366-0a3fc4a8425b")],
  },
  {
    id: "p12",
    name: "Omega 3 Daily",
    price: 31,
    category: "General",
    description: "Omega 3 para rutina de bienestar.",
    benefits: ["Apoyo general", "Rutina", "Constancia"],
    usage: "1–2 cápsulas al día con alimentos.",
    warnings:
      "Consulta si usas anticoagulantes o tienes condiciones médicas.",
    active: true,
    images: [img("photo-1522335789203-aabd1fc54bc9")],
  },
  {
    id: "p13",
    name: "Vitamina C Boost",
    price: 23,
    category: "General",
    description: "Vitamina C para tu día a día.",
    benefits: ["Rutina", "Bienestar", "Apoyo"],
    usage: "1 tableta al día.",
    warnings:
      "Producto de bienestar. Consulta si tienes condición médica.",
    active: true,
    images: [img("photo-1502741338009-cac2772e18bc")],
  },
  {
    id: "p14",
    name: "Magnesium Night",
    price: 28,
    category: "Sueño",
    description: "Magnesio para rutina nocturna y descanso.",
    benefits: ["Relajación", "Rutina de noche", "Descanso"],
    usage: "1 cápsula en la noche.",
    warnings:
      "Producto de bienestar. Consulta si tienes condición renal u otra condición médica.",
    active: true,
    images: [img("photo-1524594227084-8b1c7f1b0b52")],
  },
  {
    id: "p15",
    name: "Herbal Calm",
    price: 26,
    category: "Sueño",
    description: "Infusión/herbal para relajación.",
    benefits: ["Ritual", "Calma", "Rutina"],
    usage: "1 porción en la tarde/noche.",
    warnings:
      "Consulta si estás embarazada/lactando o con medicación.",
    active: true,
    images: [img("photo-1540555700478-4be289fbecef")],
  },
  {
    id: "p16",
    name: "Beauty Skin",
    price: 37,
    category: "Belleza",
    description: "Soporte de rutina de piel (bienestar).",
    benefits: ["Rutina", "Cuidado", "Constancia"],
    usage: "1 porción diaria.",
    warnings:
      "Producto de bienestar. No promesas médicas.",
    active: true,
    images: [img("photo-1579722821273-0f6c7d44362f")],
  },
  {
    id: "p17",
    name: "Control Appetite",
    price: 34,
    category: "Control",
    description: "Acompaña control de hábitos y disciplina.",
    benefits: ["Rutina", "Hábitos", "Constancia"],
    usage: "1 cápsula antes de comida principal.",
    warnings:
      "Producto de bienestar. Consulta si tienes condición médica.",
    active: true,
    images: [img("photo-1526402460102-41b0b4b6d5b8")],
  },
  {
    id: "p18",
    name: "Green Detox",
    price: 30,
    category: "Digestión",
    description: "Verdes para acompañar alimentación.",
    benefits: ["Rutina", "Ligereza", "Fácil de tomar"],
    usage: "1 scoop en agua.",
    warnings:
      "Producto de bienestar. No promesas médicas. Consulta si tomas medicación.",
    active: true,
    images: [img("photo-1543363366-0a3fc4a8425b")],
  },
  {
    id: "p19",
    name: "Multi Vitamin",
    price: 24,
    category: "General",
    description: "Multivitamínico para rutina diaria.",
    benefits: ["Rutina", "Apoyo general", "Constancia"],
    usage: "1 cápsula al día con alimentos.",
    warnings:
      "Producto de bienestar. Consulta si tienes condición médica.",
    active: true,
    images: [img("photo-1502741338009-cac2772e18bc")],
  },
];

const currency = (n: number) =>
  new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD" }).format(
    n
  );

function clampQty(n: number) {
  if (n < 1) return 1;
  if (n > 99) return 99;
  return n;
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "Todas">("Todas");
  const [sort, setSort] = useState<"Más vendidos" | "A-Z" | "Precio ↑" | "Precio ↓">(
    "Más vendidos"
  );
  const [selected, setSelected] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);

  // Checkout fields
  const [fullName, setFullName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [accepted, setAccepted] = useState(false);

  // Persist cart
  useEffect(() => {
    const raw = localStorage.getItem("cart_v1");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as CartItem[];
        setCart(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart_v1", JSON.stringify(cart));
  }, [cart]);

  const products = useMemo(() => SEED_PRODUCTS.filter((p) => p.active), []);

  const categories = useMemo(() => {
    const set = new Set<Category>();
    products.forEach((p) => set.add(p.category));
    return ["Todas", ...Array.from(set)] as (Category | "Todas")[];
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== "Todas") {
      list = list.filter((p) => p.category === category);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => {
        const hay = [
          p.name,
          p.category,
          p.description,
          ...(p.benefits ?? []),
          ...(p.tags ?? []),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
    }

    // sort
    if (sort === "A-Z") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Precio ↑") list.sort((a, b) => a.price - b.price);
    if (sort === "Precio ↓") list.sort((a, b) => b.price - a.price);
    if (sort === "Más vendidos") {
      list.sort((a, b) => {
        const aHot = a.tags?.includes("Más vendido") ? 1 : 0;
        const bHot = b.tags?.includes("Más vendido") ? 1 : 0;
        return bHot - aHot;
      });
    }

    return list;
  }, [products, category, query, sort]);

  const cartCount = useMemo(
    () => cart.reduce((sum, it) => sum + it.qty, 0),
    [cart]
  );
  const subtotal = useMemo(
    () => cart.reduce((sum, it) => sum + it.product.price * it.qty, 0),
    [cart]
  );

  function addToCart(p: Product, qty = 1) {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.product.id === p.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: clampQty(copy[idx].qty + qty) };
        return copy;
      }
      return [...prev, { product: p, qty: clampQty(qty) }];
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((x) => x.product.id !== id));
  }

  function setQty(id: string, qty: number) {
    setCart((prev) =>
      prev.map((x) => (x.product.id === id ? { ...x, qty: clampQty(qty) } : x))
    );
  }

  function clearCart() {
    setCart([]);
  }

  function buildWhatsappMessage() {
    const lines: string[] = [];
    lines.push(`Hola! Quiero hacer este pedido en ${BRAND_NAME}:`);
    lines.push("");
    cart.forEach((it, i) => {
      lines.push(
        `${i + 1}. ${it.product.name} x${it.qty} — ${currency(
          it.product.price * it.qty
        )}`
      );
    });
    lines.push("");
    lines.push(`Total: ${currency(subtotal)}`);
    lines.push("");
    lines.push("Datos:");
    lines.push(`Nombre: ${fullName || "-"}`);
    lines.push(`Ciudad: ${city || "-"}`);
    lines.push(`Teléfono: ${phone || "-"}`);
    if (address.trim()) lines.push(`Dirección: ${address}`);
    if (notes.trim()) lines.push(`Notas: ${notes}`);
    lines.push("");
    lines.push(
      "Entiendo que el pago y la entrega se coordinan por WhatsApp. Precios sujetos a disponibilidad."
    );

    return encodeURIComponent(lines.join("\n"));
  }

  function goWhatsapp() {
    if (!cart.length) return;
    if (!accepted) {
      alert("Debes aceptar Términos y Privacidad para finalizar.");
      return;
    }
    const msg = buildWhatsappMessage();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    window.open(url, "_blank");
  }

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-3xl border bg-white p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-slate-600">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Tienda sin pago online • Pedido por WhatsApp
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              {BRAND_NAME}: bienestar moderno, simple y premium
            </h1>
            <p className="mt-4 text-slate-600">
              Explora nuestros productos, agrega al carrito y finaliza el pedido
              por WhatsApp. Rápido, claro y sin complicaciones.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  const el = document.getElementById("catalogo");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
              >
                Ver catálogo
              </button>
              <button
                onClick={() => setShowCheckout(true)}
                className="rounded-xl border px-5 py-3 text-sm font-medium text-slate-900 hover:bg-slate-50"
              >
                Ir al carrito ({cartCount})
              </button>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              Disclaimer: Productos de bienestar. No prometemos curas ni
              resultados médicos. Consulta a un profesional si tienes dudas.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100">
              <img
                src={img("photo-1556228578-0d85b1a4d571")}
                alt="Bienestar"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-4 -left-4 hidden rounded-2xl border bg-white p-4 shadow-sm md:block">
              <div className="text-xs text-slate-500">Envíos</div>
              <div className="text-sm font-semibold">
                Coordinación por WhatsApp
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section id="catalogo" className="space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Catálogo</h2>
            <p className="text-sm text-slate-600">
              19 productos • precios visibles • carrito y checkout por WhatsApp
            </p>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <div className="relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar producto (nombre, beneficio, categoría)…"
                className="w-full rounded-xl border bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200 md:w-80"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="rounded-xl border bg-white px-3 py-2 text-sm"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="rounded-xl border bg-white px-3 py-2 text-sm"
            >
              <option>Más vendidos</option>
              <option>A-Z</option>
              <option>Precio ↑</option>
              <option>Precio ↓</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="group overflow-hidden rounded-3xl border bg-white"
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="h-full w-full object-cover transition group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3 flex gap-2">
                  {p.tags?.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/90 px-2 py-1 text-xs text-slate-700 backdrop-blur"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500">{p.category}</div>
                    <h3 className="mt-1 text-lg font-semibold">{p.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Precio</div>
                    <div className="text-lg font-semibold">
                      {currency(p.price)}
                    </div>
                  </div>
                </div>

                <ul className="mt-3 space-y-1 text-sm text-slate-600">
                  {p.benefits.slice(0, 3).map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => setSelected(p)}
                    className="flex-1 rounded-xl border px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
                  >
                    Ver detalle
                  </button>
                  <button
                    onClick={() => addToCart(p, 1)}
                    className="flex-1 rounded-xl bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart & Checkout */}
      <section className="rounded-3xl border bg-white p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Carrito</h2>
            <p className="text-sm text-slate-600">
              Ajusta cantidades y finaliza por WhatsApp.
            </p>
          </div>

          <button
            onClick={() => setShowCheckout(true)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Checkout ({cartCount})
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {!cart.length ? (
            <div className="rounded-2xl border bg-slate-50 p-4 text-sm text-slate-600">
              Tu carrito está vacío. Agrega productos del catálogo.
            </div>
          ) : (
            <>
              {cart.map((it) => (
                <div
                  key={it.product.id}
                  className="flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-20 overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={it.product.images[0]}
                        alt={it.product.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <div className="text-sm text-slate-500">
                        {it.product.category}
                      </div>
                      <div className="font-semibold">{it.product.name}</div>
                      <div className="text-sm text-slate-600">
                        {currency(it.product.price)} c/u
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="flex items-center gap-2 rounded-xl border bg-white px-2 py-1">
                      <button
                        className="h-8 w-8 rounded-lg hover:bg-slate-100"
                        onClick={() => setQty(it.product.id, it.qty - 1)}
                      >
                        −
                      </button>
                      <input
                        className="w-12 bg-transparent text-center text-sm outline-none"
                        value={it.qty}
                        onChange={(e) =>
                          setQty(it.product.id, Number(e.target.value || 1))
                        }
                      />
                      <button
                        className="h-8 w-8 rounded-lg hover:bg-slate-100"
                        onClick={() => setQty(it.product.id, it.qty + 1)}
                      >
                        +
                      </button>
                    </div>

                    <div className="w-28 text-right font-semibold">
                      {currency(it.product.price * it.qty)}
                    </div>

                    <button
                      className="rounded-xl border px-3 py-2 text-sm hover:bg-slate-50"
                      onClick={() => removeFromCart(it.product.id)}
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              ))}

              <div className="mt-4 flex flex-col gap-3 rounded-2xl border bg-slate-50 p-4 md:flex-row md:items-center md:justify-between">
                <div className="text-sm text-slate-600">
                  Subtotal/Total:{" "}
                  <span className="text-base font-semibold text-slate-900">
                    {currency(subtotal)}
                  </span>
                  <div className="mt-1 text-xs text-slate-500">
                    “El pago y la entrega se coordinan por WhatsApp. Precios
                    sujetos a disponibilidad.”
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={clearCart}
                    className="rounded-xl border px-4 py-2 text-sm hover:bg-white"
                  >
                    Vaciar carrito
                  </button>
                  <button
                    onClick={() => setShowCheckout(true)}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    Finalizar
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white shadow-lg hover:bg-emerald-700"
      >
        WhatsApp
        <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">
          {cartCount}
        </span>
      </a>

      {/* Product modal */}
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl bg-white">
            <div className="grid md:grid-cols-2">
              <div className="bg-slate-100">
                <img
                  src={selected.images[0]}
                  alt={selected.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-slate-500">
                      {selected.category}
                    </div>
                    <h3 className="mt-1 text-2xl font-semibold">
                      {selected.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">Precio</div>
                    <div className="text-xl font-semibold">
                      {currency(selected.price)}
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600">
                  {selected.description}
                </p>

                <div className="mt-5">
                  <div className="text-sm font-semibold">Beneficios</div>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {selected.benefits.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <div className="text-sm font-semibold">Modo de uso</div>
                  <p className="mt-2 text-sm text-slate-600">{selected.usage}</p>
                </div>

                {selected.ingredients && (
                  <div className="mt-5">
                    <div className="text-sm font-semibold">Ingredientes</div>
                    <p className="mt-2 text-sm text-slate-600">
                      {selected.ingredients}
                    </p>
                  </div>
                )}

                <div className="mt-5 rounded-2xl border bg-slate-50 p-4 text-xs text-slate-600">
                  <div className="font-semibold text-slate-900">
                    Advertencia / Disclaimer
                  </div>
                  <p className="mt-1">{selected.warnings}</p>
                </div>

                <div className="mt-6 flex gap-2">
                  <button
                    onClick={() => addToCart(selected, 1)}
                    className="flex-1 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    Agregar al carrito
                  </button>
                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-xl border px-4 py-2 text-sm hover:bg-slate-50"
                  >
                    Cerrar
                  </button>
                </div>

                {/* Related */}
                <div className="mt-8">
                  <div className="text-sm font-semibold">Relacionados</div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {products
                      .filter(
                        (p) =>
                          p.category === selected.category && p.id !== selected.id
                      )
                      .slice(0, 4)
                      .map((p) => (
                        <button
                          key={p.id}
                          onClick={() => setSelected(p)}
                          className="rounded-xl border p-3 text-left hover:bg-slate-50"
                        >
                          <div className="text-xs text-slate-500">{p.category}</div>
                          <div className="text-sm font-semibold">{p.name}</div>
                          <div className="text-sm text-slate-600">
                            {currency(p.price)}
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checkout modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white">
            <div className="border-b p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">Checkout</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Finaliza tu pedido por WhatsApp (sin pago online).
                  </p>
                </div>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="rounded-xl border px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Cerrar
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="rounded-2xl border bg-slate-50 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span>Total</span>
                  <span className="text-base font-semibold">
                    {currency(subtotal)}
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-600">
                  “El pago y la entrega se coordinan por WhatsApp. Precios sujetos
                  a disponibilidad.”
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-xs text-slate-600">Nombre</label>
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600">Ciudad</label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                    placeholder="Quito / Guayaquil…"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600">Teléfono</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                    placeholder="+593…"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600">
                    Dirección (opcional)
                  </label>
                  <input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                    placeholder="Calle, referencia…"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600">
                  Notas (opcional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1 w-full rounded-xl border px-3 py-2 text-sm"
                  rows={3}
                  placeholder="Horario de entrega, color/sabor, etc."
                />
              </div>

              <label className="flex items-start gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-1"
                />
                <span>
                  Acepto{" "}
                  <a className="underline" href="/terminos">
                    Términos
                  </a>{" "}
                  y{" "}
                  <a className="underline" href="/privacidad">
                    Privacidad
                  </a>
                  .
                </span>
              </label>

              <div className="flex flex-col gap-2 md:flex-row md:justify-between">
                <button
                  onClick={() => setShowCheckout(false)}
                  className="rounded-xl border px-4 py-2 text-sm hover:bg-slate-50"
                >
                  Seguir comprando
                </button>

                <button
                  disabled={!cart.length}
                  onClick={goWhatsapp}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  Enviar pedido por WhatsApp
                </button>
              </div>

              <div className="text-xs text-slate-500">
                Consejo: Cambia el número de WhatsApp arriba en el código:
                <span className="font-mono"> WHATSAPP_NUMBER </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
