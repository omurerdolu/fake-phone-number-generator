import { useEffect, useState } from "react"

import "./style.css"

const countries = [
  { code: "TR", name: "Türkiye" },
  { code: "US", name: "ABD" },
  { code: "UK", name: "İngiltere" },
  { code: "DE", name: "Almanya" }
]

const randomDigits = (length: number) =>
  Array.from({ length }, () => Math.floor(Math.random() * 10)).join("")

const generateFakeNumber = (countryCode: string) => {
  switch (countryCode) {
    case "US":
      // 555-0100 through 555-0199 are reserved for fictional use.
      return `+1 (202) 555-01${randomDigits(2)}`
    case "UK":
      // 07700 900000 through 07700 900999 are reserved for drama use.
      return `+44 7700 90${randomDigits(4)}`
    case "TR":
      return `+90 5${randomDigits(2)} ${randomDigits(3)} ${randomDigits(2)} ${randomDigits(2)}`
    case "DE":
      return `+49 151 ${randomDigits(8)}`
    default:
      throw new Error(`Unsupported country code: ${countryCode}`)
  }
}

function IndexPopup() {
  const [country, setCountry] = useState(countries[0].code)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return

    const timeout = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const generateNumber = () => {
    setPhoneNumber(generateFakeNumber(country))
    setCopied(false)
    setMessage(
      "Yalnızca test amaçlıdır. Arama veya mesaj gönderimi için kullanmayın."
    )
  }

  const copyPhoneNumber = async () => {
    if (!phoneNumber) return

    try {
      await navigator.clipboard.writeText(phoneNumber)
      setCopied(true)
    } catch (error) {
      setCopied(false)
      console.error("Sahte numara panoya kopyalanamadı.", error)
      setMessage("Numara kopyalanamadı. Lütfen tekrar deneyin.")
    }
  }

  return (
    <main className="w-80 bg-slate-50 p-5 text-slate-900">
      <header className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 8h10M7 12h6m-9 8 2.2-3.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8H4Z"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight">
            Sahte Numara Üretici
          </h1>
          <p className="text-xs text-slate-500">
            Ücretsiz, anında ve çevrimdışı
          </p>
        </div>
      </header>

      <section className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-slate-700">
            Ülke Seçin
          </span>
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            onChange={(event) => setCountry(event.target.value)}
            value={country}>
            {countries.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <button
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:bg-indigo-800"
          onClick={generateNumber}
          type="button">
          Sahte Numara Üret
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
      </section>

      <section
        aria-label="Sahte telefon numarası"
        className="mt-5 rounded-xl border border-indigo-100 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500">
            Test numaranız
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Çevrimdışı
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-bold tracking-wide text-slate-900">
            {phoneNumber || "Numara üretin"}
          </p>
          <button
            aria-label="Panoya kopyala"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!phoneNumber}
            onClick={copyPhoneNumber}
            title="Panoya kopyala"
            type="button">
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 8V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3M5 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z"
              />
            </svg>
          </button>
        </div>
        <p aria-live="polite" className="mt-1 min-h-4 text-xs text-slate-500">
          {copied
            ? "Kopyalandı!"
            : message || "Yalnızca form ve arayüz testleri içindir."}
        </p>
      </section>

      <a
        className="mt-4 block rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-3.5 text-white shadow-sm transition hover:from-indigo-700 hover:to-violet-700"
        href="https://smsonayhizmeti.com"
        rel="noopener noreferrer"
        target="_blank">
        <span className="block text-xs font-medium text-indigo-100">
          Gerçek bir SMS onay koduna mı ihtiyacınız var?
        </span>
        <span className="mt-1 flex items-center justify-between text-sm font-bold">
          Gerçek SMS kodu alın
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <footer className="mt-5 border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
        Powered by{" "}
        <a
          className="font-semibold text-indigo-600 transition hover:text-indigo-700"
          href="https://smsonayhizmeti.com"
          rel="noopener noreferrer"
          target="_blank">
          smsonayhizmeti.com
        </a>
      </footer>
    </main>
  )
}

export default IndexPopup
