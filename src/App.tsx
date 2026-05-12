import { useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
})

function App() {
  const [text, setText] = useState('')
  const [tone, setTone] = useState('formal')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleTransform = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const message = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: `Rewrite the following text in a ${tone} tone. Return only the rewritten text, no explanations.\n\n${text}`,
          },
        ],
      })
      const content = message.content[0]
      if (content.type === 'text') {
        setResult(content.text)
      }
    } catch(err) {
      setError(`Something went wrong while loading: ${err}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">AI Text Transformer</h1>
        <textarea
          className="w-full border border-gray-300 rounded-lg p-3 text-sm resize-none h-36 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your text here..."
        />
        <select
          className="mt-3 w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <option value="formal">Formal</option>
          <option value="casual">Casual</option>
          <option value="seo">SEO</option>
        </select>
        <button
          className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleTransform}
          disabled={isLoading || !text}
        >
          {isLoading ? 'Transforming...' : 'Transform'}
        </button>
        {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}
        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-700">{result}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App