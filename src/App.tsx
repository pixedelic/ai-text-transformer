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
    <div>
      <h1>AI Text Transformer</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select
        value={tone}
        onChange={(e) => setTone(e.target.value)}
      >
        <option value="formal">Formal</option>
        <option value="casual">Casual</option>
        <option value="seo">SEO</option>
      </select>
      <button onClick={handleTransform}>Transform</button>
      {result && <p>{result}</p>}
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
    </div>
  )
}

export default App