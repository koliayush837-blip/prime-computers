"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";

type StoreState = {
  saved: string[];
  ready: boolean;
  origin: string;
  toggle: (slug: string) => void;
};
const StoreContext = createContext<StoreState>({
  saved: [],
  ready: false,
  origin: "",
  toggle: () => {},
});
export const useStore = () => useContext(StoreContext);
const memory: Record<string, string> = {};
const emptySnapshot = () => "[]";
function subscribeToLocal(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("prime-local-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("prime-local-change", callback);
  };
}
function snapshot(key: string) {
  try {
    return localStorage.getItem(key) || memory[key] || "[]";
  } catch {
    return memory[key] || "[]";
  }
}
function parseList(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter(
          (s): s is string =>
            typeof s === "string" && products.some((p) => p.slug === s),
        )
      : [];
  } catch {
    return [];
  }
}
export function readLocalList(key: string) {
  return parseList(snapshot(key));
}
export function writeLocalList(key: string, list: string[]) {
  const raw = JSON.stringify(list);
  memory[key] = raw;
  try {
    localStorage.setItem(key, raw);
  } catch {
    /* In-memory fallback when storage is unavailable. */
  }
  window.dispatchEvent(new Event("prime-local-change"));
}
export function useLocalList(key: string) {
  const raw = useSyncExternalStore(
    subscribeToLocal,
    () => snapshot(key),
    emptySnapshot,
  );
  return useMemo(() => parseList(raw), [raw]);
}
export function StoreProvider({
  children,
  origin,
}: {
  children: ReactNode;
  origin: string;
}) {
  const saved = useLocalList("prime-wishlist");
  const ready = useSyncExternalStore(
    subscribeToLocal,
    () => true,
    () => false,
  );
  const [notice, setNotice] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const toggle = (slug: string) => {
    const current = readLocalList("prime-wishlist");
    const exists = current.includes(slug);
    writeLocalList(
      "prime-wishlist",
      exists ? current.filter((s) => s !== slug) : [...current, slug],
    );
    setNotice(exists ? "Removed from wishlist" : "Added to your wishlist");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(""), 2800);
  };
  const clientOrigin = useSyncExternalStore(
    subscribeToLocal,
    () => window.location.origin,
    () => origin,
  );
  return (
    <StoreContext.Provider value={{ saved, ready, toggle, origin: clientOrigin }}>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.15 }}>
        {children}
      </MotionConfig>
      <div className={`toast ${notice ? "show" : ""}`} role="status">
        {notice && (
          <>
            <Check size={16} />
            {notice}
            <Link href="/wishlist" onClick={() => setNotice("")}>
              View
            </Link>
          </>
        )}
      </div>
    </StoreContext.Provider>
  );
}
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y: reduce ? 0 : 4 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: reduce ? 0 : 0.16, delay: Math.min(delay, 0.06) }}
    >
      {children}
    </motion.div>
  );
}
export function Dialog({
  children,
  onClose,
  title,
  className = "",
}: {
  children: ReactNode;
  onClose: () => void;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    const active = document.activeElement as HTMLElement | null;
    const old = document.body.style.overflow;
    if (el && !el.open) el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = old;
      active?.focus();
    };
  }, []);
  return (
    <dialog
      className={`dialog ${className}`}
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      <div className="dialog-title">
        <h2>{title}</h2>
        <button
          type="button"
          onClick={onClose}
          className="icon-btn"
          aria-label={`Close ${title.toLowerCase()}`}
        >
          <X size={21} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
