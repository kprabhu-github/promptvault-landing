export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight">Your prompts, locally yours.</h1>
        <p className="mt-4 text-lg text-gray-600">
          PromptVault saves, searches, and inserts AI prompts on any site. No account.
          No paywall on the prompts you write. Hotkey: <kbd className="px-2 py-1 border rounded">⌘⇧P</kbd>.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <a
            href="https://chromewebstore.google.com/detail/REPLACE_WITH_EXTENSION_ID"
            className="px-5 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
          >Add to Chrome</a>
          <a
            href="https://microsoftedge.microsoft.com/addons/detail/REPLACE_WITH_PRODUCT_ID"
            className="px-5 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50"
          >Add to Edge</a>
        </div>
        <p className="mt-12 text-sm text-gray-400">
          (Demo GIF will go here — placeholder until v1.0.0 ships and screenshots are captured.)
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-semibold">No account</h3>
          <p className="text-sm text-gray-600 mt-1">Install and use. No signup. Ever.</p>
        </div>
        <div>
          <h3 className="font-semibold">No telemetry</h3>
          <p className="text-sm text-gray-600 mt-1">Zero tracking, zero network calls.</p>
        </div>
        <div>
          <h3 className="font-semibold">Open source</h3>
          <p className="text-sm text-gray-600 mt-1">MIT licensed. Audit the code yourself.</p>
        </div>
      </section>

      <footer className="max-w-3xl mx-auto px-6 py-8 text-sm text-gray-500 border-t border-gray-200 mt-12 flex justify-between">
        <span>PromptVault © {new Date().getFullYear()}</span>
        <span className="space-x-4">
          <a href="/privacy" className="hover:text-gray-900">Privacy</a>
          <a href="/terms" className="hover:text-gray-900">Terms</a>
          <a href="https://github.com" className="hover:text-gray-900">GitHub</a>
        </span>
      </footer>
    </main>
  )
}
