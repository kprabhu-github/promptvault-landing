export const metadata = { title: 'PromptVault — Privacy' }

export default function Privacy() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 prose prose-gray">
      <h1>Privacy Policy</h1>
      <p>
        PromptVault collects nothing. All prompts are stored locally in your browser&apos;s
        IndexedDB. We do not run any servers. We do not use analytics. We do not embed
        third-party scripts.
      </p>
      <p>If we ever change this, we will say so prominently on this page.</p>
      <p className="text-sm text-gray-500">Last updated: 2026-05-25.</p>
      <p><a href="/">← Back home</a></p>
    </main>
  )
}
