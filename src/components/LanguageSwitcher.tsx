import { useEffect, useRef, useState } from "react"
import { useLanguage, type Language } from "../i18n"
import cambodiaFlag from "../images/flage/cambodia_flag.png"
import chinaFlag from "../images/flage/china_flag.png"
import unitedFlag from "../images/flage/united_flag.png"

type LanguageOption = {
  code: Language
  label: string
  flag: string
}

const LANGUAGES: LanguageOption[] = [
  { code: "km", label: "Khmer", flag: cambodiaFlag },
  { code: "en", label: "English", flag: unitedFlag },
  { code: "cn", label: "Chinese", flag: chinaFlag },
]

const FLAG_STYLE = {
  width: 18,
  height: 18,
  borderRadius: "50%",
  objectFit: "cover" as const,
  flexShrink: 0,
}

export default function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean
}) {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <div ref={ref} style={{ position: "relative", flexShrink: 0 }}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t("Select language")}
        aria-haspopup="menu"
        aria-expanded={open}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: compact ? "7px 10px" : "8px 12px",
          background: "none",
          border: "1px solid rgba(184,134,11,0.3)",
          cursor: "pointer",
          color: "#000000",
          fontFamily: "'Inter', 'Noto Sans Khmer', 'Noto Sans SC', sans-serif",
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        <img
          src={current.flag}
          alt=""
          width={18}
          height={18}
          style={FLAG_STYLE}
        />
        <span>{current.label}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            right: 0,
            minWidth: 160,
            background: "#FAF7F2",
            border: "1px solid rgba(184,134,11,0.25)",
            boxShadow: "0 12px 32px rgba(44,26,14,0.14)",
            padding: 6,
            zIndex: 120,
          }}
        >
          {LANGUAGES.map(({ code, label, flag }) => (
            <button
              key={code}
              type="button"
              role="menuitemradio"
              aria-checked={language === code}
              onClick={() => {
                setLanguage(code)
                setOpen(false)
              }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                width: "100%",
                padding: "10px 12px",
                background: language === code ? "rgba(184,134,11,0.1)" : "none",
                border: "none",
                cursor: "pointer",
                color: "#000000",
                fontFamily: "'Inter', 'Noto Sans Khmer', 'Noto Sans SC', sans-serif",
                fontSize: 13,
                fontWeight: language === code ? 700 : 500,
                textAlign: "left",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <img
                  src={flag}
                  alt=""
                  width={18}
                  height={18}
                  style={FLAG_STYLE}
                />
                <span>{label}</span>
              </span>
              <span style={{ color: "#B8860B", fontSize: 13 }}>
                {language === code ? "✓" : ""}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
